// Data layer for the Agents area of the Marketing desk. It reuses the SAME database functions as Agent Supervision
// (student site) and the Agents page in admin; nothing new is created in the database.
// Every wrapper is non-throwing and returns { ok, data?, error? }. Lists are cached in sessionStorage for 90 seconds
// (Supabase egress is limited): no polling, no bulk table reads.
import { createIsolatedClient, supabaseClient } from './supabaseClient';
import { fullPhone, phoneHelp } from './ugPhone';
import { mainSiteUrl } from './dashboards';

export interface Agent {
    id: string;
    name: string;
    slug: string;
    staff_code?: string | null;
    role: string | null;
    agent_type?: 'student_agent' | 'field_only';
    email?: string | null;
    phone?: string | null;
    active: boolean;
    linked: boolean;
    registered: number;
    accounts: number;
    waiting?: number;
    registered_today?: number;
    registered_7d?: number;
    last_activity_at?: string | null;
}

export interface Registration {
    id: string;
    created_at: string;
    full_name: string;
    phone: string;
    email: string | null;
    location: string | null;
    course_title: string;
    status: string;
    staff_id: string;
    field_officer: string;
    agent_type: 'student_agent' | 'field_only';
}

export interface StudentHit {
    id: string; name: string; email: string; phone: string | null; location: string | null;
    is_agent: boolean; agent_slug: string | null; agent_code: string | null; agent_active: boolean | null;
}

export interface Result<T> { ok: boolean; data?: T; error?: string }

const TTL_MS = 90_000;
const KEY = 'welile_mkt_agents_v1';
type Bucket = { at: number; agents?: Agent[]; regs?: Registration[] };

const readBucket = (): Bucket | null => {
    try {
        const raw = sessionStorage.getItem(KEY);
        if (!raw) return null;
        const b = JSON.parse(raw) as Bucket;
        return Date.now() - b.at < TTL_MS ? b : null;
    } catch { return null; }
};
const writeBucket = (patch: Partial<Bucket>) => {
    try {
        const old = readBucket() || { at: Date.now() };
        sessionStorage.setItem(KEY, JSON.stringify({ ...old, ...patch, at: old.at }));
    } catch { /* storage blocked: fine */ }
};
/** Forget the cached lists (call after adding, switching on or off an agent). */
export function invalidateAgents(): void {
    try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
}

const msg = (e: unknown): string => (e instanceof Error ? e.message : typeof e === 'object' && e && 'message' in e ? String((e as { message: unknown }).message) : 'Something went wrong. Please try again.');

export async function loadAgents(force = false): Promise<Result<Agent[]>> {
    const hit = !force ? readBucket() : null;
    if (hit?.agents) return { ok: true, data: hit.agents };
    try {
        const { data, error } = await supabaseClient.rpc('admin_agent_funnel', { p_since: null });
        if (error) return { ok: false, error: error.message };
        const agents = (data || []) as Agent[];
        writeBucket({ agents });
        return { ok: true, data: agents };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

/** The newest registrations by agents (same list Agent Supervision shows). */
export async function loadRegistrations(force = false): Promise<Result<Registration[]>> {
    const hit = !force ? readBucket() : null;
    if (hit?.regs) return { ok: true, data: hit.regs };
    try {
        const { data, error } = await supabaseClient.rpc('supervisor_recent_registrations', { p_limit: 300 });
        if (error) return { ok: false, error: error.message };
        const regs = (data || []) as Registration[];
        writeBucket({ regs });
        return { ok: true, data: regs };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

export async function setAgentActive(staffId: string, active: boolean): Promise<Result<null>> {
    try {
        const { error } = await supabaseClient.rpc('supervisor_toggle_agent', { p_staff_id: staffId, p_active: active });
        if (error) return { ok: false, error: error.message };
        invalidateAgents();
        return { ok: true, data: null };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

export async function searchStudents(q: string): Promise<Result<StudentHit[]>> {
    try {
        const { data, error } = await supabaseClient.rpc('supervisor_student_search', { p_q: q.trim() });
        if (error) return { ok: false, error: error.message };
        return { ok: true, data: (data || []) as StudentHit[] };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

export async function makeStudentAgent(userId: string): Promise<Result<{ name: string; slug: string; code: string }>> {
    try {
        const { data, error } = await supabaseClient.rpc('supervisor_make_student_agent', { p_user_id: userId, p_role: 'Sales agent' });
        const r = (data || {}) as { ok?: boolean; message?: string; name?: string; slug?: string; staff_code?: string };
        if (error || !r.ok) return { ok: false, error: error?.message || r.message || 'Could not make this student an agent.' };
        invalidateAgents();
        return { ok: true, data: { name: r.name || '', slug: r.slug || '', code: r.staff_code || '' } };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

const slugify = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const tempPassword = (): string => {
    const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz';
    const digits = '23456789';
    const pick = (set: string) => set[crypto.getRandomValues(new Uint32Array(1))[0] % set.length];
    return `${Array.from({ length: 6 }, () => pick(letters)).join('')}-${Array.from({ length: 4 }, () => pick(digits)).join('')}`;
};

export interface NewAgentInfo { name: string; slug: string; code: string; email?: string; password?: string; hasLogin: boolean }

/**
 * Add an agent. With an email: a full field agent login (same steps as Agent Supervision: account, then the finishing
 * function). Without an email: a link-only agent (same row the Staff and links page adds), who gets a personal sign-up link.
 */
export async function addAgent(input: { name: string; phone: string; email: string }): Promise<Result<NewAgentInfo>> {
    const name = input.name.trim();
    const phone = fullPhone(input.phone);
    const email = input.email.trim().toLowerCase();
    if (name.length < 2) return { ok: false, error: 'Please write the agent\'s name.' };
    if (!phone) return { ok: false, error: phoneHelp(input.phone) };
    try {
        if (!email) {
            const { count } = await supabaseClient.from('staff_members').select('id', { count: 'exact', head: true });
            const code = `WSI-STF-${String((count || 0) + 1).padStart(3, '0')}`;
            const { error } = await supabaseClient.from('staff_members').insert({
                display_name: name, staff_code: code, slug: slugify(code), role: 'Sales agent', phone,
            });
            if (error) return { ok: false, error: /duplicate|unique/i.test(error.message) ? 'That code is already used. Please try again.' : error.message };
            invalidateAgents();
            return { ok: true, data: { name, slug: slugify(code), code, hasLogin: false } };
        }
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { ok: false, error: 'That email does not look right.' };
        const password = tempPassword();
        const isolated = createIsolatedClient();
        const { data: su, error: suErr } = await isolated.auth.signUp({
            email, password,
            options: { data: { full_name: name, phone, signup_source: 'supervisor_field_agent', is_field_only: true, must_change_password: true } },
        });
        if (suErr) return { ok: false, error: /already|registered|exists/i.test(suErr.message) ? 'That email already has an account. Use another email, or use "Make a student an agent".' : suErr.message };
        if (su?.user && (!su.user.identities || su.user.identities.length === 0)) return { ok: false, error: 'That email already has an account. Use another email, or use "Make a student an agent".' };
        const { data, error } = await supabaseClient.rpc('supervisor_finalize_field_agent', { p_email: email, p_name: name, p_phone: phone, p_role: 'Field Agent' });
        const d = (data || {}) as { ok?: boolean; message?: string; slug?: string; staff_code?: string; name?: string };
        if (error || !d.ok) return { ok: false, error: error?.message || d.message || 'Could not finish adding this agent.' };
        invalidateAgents();
        return { ok: true, data: { name: d.name || name, slug: d.slug || '', code: d.staff_code || '', email, password, hasLogin: true } };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

// ---- small helpers used by the screens --------------------------------------------------------------------------
export const agentLink = (slug: string): string => mainSiteUrl(`/join/${slug}`);

/** Phone digits for wa.me and tel: (Uganda: 07... becomes 2567...). Empty when there is no usable number. */
export function phoneDigits(p: string | null | undefined): string {
    const d = (p || '').replace(/\D/g, '');
    if (d.length < 7) return '';
    return d.startsWith('0') ? `256${d.slice(1)}` : d;
}
export const whatsappUrl = (phone: string | null | undefined, text = ''): string => `https://wa.me/${phoneDigits(phone)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const callUrl = (phone: string | null | undefined): string => `tel:+${phoneDigits(phone)}`;

export const linkMessage = (name: string, link: string): string =>
    `Hello ${name.split(' ')[0]}, this is your personal Welile School of AI sign-up link. Share it with people who want to learn AI for free: ${link}`;
export const loginMessage = (name: string, email: string, password: string, code: string): string =>
    `Hello ${name.split(' ')[0]}, your Welile School of AI agent account is ready.\n\nSign in at: ${mainSiteUrl('/login')}\nEmail: ${email}\nTemporary password: ${password}${code ? `\nAgent code: ${code}` : ''}\n\nYou will choose your own password the first time you sign in.`;

export const isWaiting = (r: Registration): boolean => r.status !== 'account_created';

/** 'quiet' when an agent has registered nobody in the last 7 days (or is switched off). */
export function agentState(a: Agent): 'active' | 'quiet' | 'off' {
    if (!a.active) return 'off';
    return (a.registered_7d || 0) > 0 ? 'active' : 'quiet';
}

/** Kampala time label for a registration, for example "Mon 14:05". */
export function timeLabel(iso: string): string {
    return new Date(iso).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Africa/Kampala' });
}

// ---- Reports (daily, weekly Monday to Sunday, monthly) -------------------------------------------------------------
/** One agent on one day, as the database counts it (days are Kampala days). */
export interface DaySummary {
    reg_date: string;           // YYYY-MM-DD
    staff_id: string;
    field_officer: string;
    total_registered: number;
    field_registered: number;   // registered by the agent in the agent portal
    link_signups: number;       // signed up themselves through the agent's link
    accounts_opened: number;
    waiting_signup: number;
}
/** One person an agent brought in. */
export interface AgentPerson {
    name: string; email: string | null; phone: string | null; location: string | null; joined: string;
    course: string; source: 'Registered by agent' | 'Joined via link'; stage: string;
}

const SUMMARY_KEY = 'welile_mkt_summary_v1';
const readCache = <T,>(key: string): T | null => {
    try {
        const raw = sessionStorage.getItem(key);
        if (!raw) return null;
        const b = JSON.parse(raw) as { at: number; v: T };
        return Date.now() - b.at < TTL_MS ? b.v : null;
    } catch { return null; }
};
const writeCache = (key: string, v: unknown) => { try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), v })); } catch { /* ignore */ } };

/** Day-by-day totals for every agent from `sinceDay` (YYYY-MM-DD, Kampala) to now. Cached for 90 seconds. */
export async function loadDaySummary(sinceDay: string, force = false): Promise<Result<DaySummary[]>> {
    const key = `${SUMMARY_KEY}:${sinceDay}`;
    const hit = !force ? readCache<DaySummary[]>(key) : null;
    if (hit) return { ok: true, data: hit };
    try {
        const { data, error } = await supabaseClient.rpc('admin_agent_registration_summary', { p_since: `${sinceDay}T00:00:00+03:00` });
        if (error) return { ok: false, error: error.message };
        const rows = (data || []) as DaySummary[];
        writeCache(key, rows);
        return { ok: true, data: rows };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

/** The people one agent brought in from `sinceDay` on, each marked "Registered by agent" or "Joined via link". */
export async function loadAgentPeople(staffId: string, sinceDay: string, force = false): Promise<Result<AgentPerson[]>> {
    const key = `${SUMMARY_KEY}:p:${staffId}:${sinceDay}`;
    const hit = !force ? readCache<AgentPerson[]>(key) : null;
    if (hit) return { ok: true, data: hit };
    try {
        const { data, error } = await supabaseClient.rpc('admin_agent_clients', { p_staff: staffId, p_since: `${sinceDay}T00:00:00+03:00` });
        if (error) return { ok: false, error: error.message };
        const rows = (data || []) as AgentPerson[];
        writeCache(key, rows);
        return { ok: true, data: rows };
    } catch (e) { return { ok: false, error: msg(e) }; }
}

// Kampala calendar days as YYYY-MM-DD strings (no daylight saving, always +3 hours)
export const kampalaDay = (d: Date | string): string => new Date(new Date(d).getTime() + 3 * 3600 * 1000).toISOString().slice(0, 10);
export const todayDay = (): string => kampalaDay(new Date());
export const addDay = (day: string, n: number): string => new Date(new Date(`${day}T12:00:00Z`).getTime() + n * 86400000).toISOString().slice(0, 10);
/** Monday of the week a day falls in (weeks run Monday to Sunday). */
export const weekStart = (day: string): string => addDay(day, -((new Date(`${day}T12:00:00Z`).getUTCDay() + 6) % 7));
export const monthStart = (day: string): string => `${day.slice(0, 7)}-01`;
export const monthEnd = (day: string): string => { const d = new Date(`${day.slice(0, 7)}-01T12:00:00Z`); d.setUTCMonth(d.getUTCMonth() + 1); d.setUTCDate(0); return d.toISOString().slice(0, 10); };
export const addMonth = (day: string, n: number): string => { const d = new Date(`${day.slice(0, 7)}-01T12:00:00Z`); d.setUTCMonth(d.getUTCMonth() + n); return d.toISOString().slice(0, 10); };
