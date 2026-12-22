import { supabase } from './supabaseClient';
import type { Row } from './outreachTemplate';

/** Agent outreach report (the Weekly Outreach Template, in the app). Every call goes through a database function that
 *  touches only the signed-in agent's own rows. Saves made with no connection wait on the phone and are sent later. */

export interface OutreachCheck {
    people: number; new: number; growth: number; no_phone: number; consent_yes: number; lessons: number; days_taught: number;
    certificates: number; rent: number; job: number; partnership: number; requests_in_period: number;
    account_opened: number; enrolled: number; completed: number; using_ai: number; got_job: number; follow_up: number;
    under_18: number; female: number; male: number;
}
export interface MyRows { agent: string; people: Row[]; lessons: Row[]; requests: Row[] }
export interface RegisteredNotListed { name: string; phone: string; location: string | null; course: string | null; consent: boolean | null; registered_on: string }
export interface SaveResult { ok: boolean; error?: string; queued?: boolean; id?: string; learner_id?: string; exists?: boolean; saved?: number; errors?: { row: number; error: string }[] }
export interface ImportResult { people_added: number; people_updated: number; lessons_saved: number; requests_saved: number; errors: { sheet: string; row: number; error: string }[] }

type Kind = 'person' | 'lessons' | 'request';
/** `refused` holds the reason. A refused entry stays on the phone until the agent corrects or removes it. */
export interface Pending { kind: Kind; payload: any; at: string; refused?: string }

const QUEUE_KEY = 'welile_outreach_queue_v1';
const readQueue = (): Pending[] => { try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch { return []; } };
const writeQueue = (q: Pending[]) => { try { localStorage.setItem(QUEUE_KEY, JSON.stringify(q)); } catch { /* storage blocked */ } };
export const outreachQueued = () => readQueue().filter(x => !x.refused).length;
export const outreachRefused = (): Pending[] => readQueue().filter(x => x.refused);
export const removeOutreachRefused = (at: string) => writeQueue(readQueue().filter(x => !(x.refused && x.at === at)));
const isNetwork = (msg: string) => /fetch|network|offline|failed to load/i.test(msg);

const FN: Record<Kind, [string, string]> = { person: ['op_save_person', 'p'], lessons: ['op_add_lessons', 'p_rows'], request: ['op_save_request', 'p'] };

async function call(kind: Kind, payload: any): Promise<SaveResult> {
    const [fn, arg] = FN[kind];
    const { data, error } = await supabase.rpc(fn, { [arg]: payload });
    if (error) {
        if (isNetwork(error.message || '')) throw new Error('NETWORK');
        return { ok: false, error: error.message };
    }
    return (data || { ok: false, error: 'No answer' }) as SaveResult;
}

async function save(kind: Kind, payload: any): Promise<SaveResult> {
    try {
        return await call(kind, payload);
    } catch (e: any) {
        if (e?.message !== 'NETWORK') return { ok: false, error: e?.message || 'Could not save' };
        const q = readQueue();
        q.push({ kind, payload, at: new Date().toISOString() });
        writeQueue(q);
        return { ok: true, queued: true };
    }
}

export const savePerson = (p: Row) => save('person', p);
export const addLessons = (rows: Row[]) => save('lessons', rows);
export const saveRequest = (p: Row) => save('request', p);

/** Sends what waited on the phone. Returns how many were sent and the ones the server refused (with the reason).
 *  Refused entries are kept on the phone so the agent can correct them. */
export async function flushOutreachQueue(): Promise<{ sent: number; rejected: { what: string; reason: string }[] }> {
    const q = readQueue();
    if (!outreachQueued()) return { sent: 0, rejected: [] };
    const left: Pending[] = [];
    const rejected: { what: string; reason: string }[] = [];
    let sent = 0;
    for (const item of q) {
        if (item.refused) { left.push(item); continue; }
        try {
            const r = await call(item.kind, item.payload);
            if (r.ok) sent++;
            else if (/JWT|not authenticated|Only agents can/i.test(r.error || '')) left.push(item);   // signed out: try again later
            else {
                const reason = r.error || r.errors?.[0]?.error || 'refused';
                rejected.push({ what: item.kind === 'lessons' ? 'Lessons' : String(item.payload?.name || item.kind), reason });
                left.push({ ...item, refused: reason });
            }
        } catch {
            left.push(item);
        }
    }
    writeQueue(left);
    return { sent, rejected };
}

export async function loadMyRows(): Promise<MyRows> {
    const { data, error } = await supabase.rpc('op_my_rows');
    if (error) throw new Error(error.message);
    return data as MyRows;
}
export async function loadRegisteredNotListed(): Promise<RegisteredNotListed[]> {
    const { data, error } = await supabase.rpc('op_registered_not_listed');
    if (error) throw new Error(error.message);
    return (data || []) as RegisteredNotListed[];
}
export async function loadMyCheck(from: string, to: string): Promise<OutreachCheck> {
    const { data, error } = await supabase.rpc('op_my_check', { p_from: from, p_to: to });
    if (error) throw new Error(error.message);
    return data as OutreachCheck;
}
export async function importSheet(p: { people: Row[]; lessons: Row[]; requests: Row[] }): Promise<ImportResult> {
    const { data, error } = await supabase.rpc('op_import', { p });
    if (error) throw new Error(error.message);
    return data as ImportResult;
}

// ---- Kampala calendar periods ---------------------------------------------------------------------------------
export type PeriodKind = 'day' | 'week' | 'month';
export const kampalaToday = (): string =>
    new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kampala', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const toDate = (s: string) => new Date(s + 'T00:00:00Z');
const fmt = (d: Date) => d.toISOString().slice(0, 10);
export const addDays = (s: string, n: number) => { const d = toDate(s); d.setUTCDate(d.getUTCDate() + n); return fmt(d); };
/** The period of a kind that contains the given day. Weeks are Monday to Sunday. */
export function periodOf(kind: PeriodKind, day: string): { from: string; to: string } {
    if (kind === 'day') return { from: day, to: day };
    const d = toDate(day);
    if (kind === 'week') { const back = (d.getUTCDay() + 6) % 7; const from = addDays(day, -back); return { from, to: addDays(from, 6) }; }
    const from = fmt(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1)));
    const to = fmt(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)));
    return { from, to };
}
export function shiftPeriod(kind: PeriodKind, from: string, dir: -1 | 1): string {
    if (kind === 'day') return addDays(from, dir);
    if (kind === 'week') return addDays(from, 7 * dir);
    const d = toDate(from); return fmt(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + dir, 1)));
}
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const dayText = (s: string | null | undefined) => { if (!s) return ''; const d = toDate(String(s).slice(0, 10)); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
export const periodText = (kind: PeriodKind, from: string, to: string) => {
    if (kind === 'day') return dayText(from);
    if (kind === 'month') { const d = toDate(from); return `${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; }
    return `${dayText(from)} – ${dayText(to)}`;
};

// ---- Scanning paper forms ----------------------------------------------------------------------------------------
export interface ScannedPerson { name: string; phone: string; smartphone: string; sex: string; district: string; village: string; occupation: string; photo: number; unclear: boolean }

/** A photo shrunk on the phone before it is sent (about 2000 px on the long side, JPEG), as base64 without the prefix. */
export async function shrinkPhoto(file: File, max = 2000): Promise<{ mime: string; data: string; preview: string }> {
    const url = URL.createObjectURL(file);
    try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url; });
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        const preview = c.toDataURL('image/jpeg', 0.82);
        return { mime: 'image/jpeg', data: preview.split(',')[1], preview };
    } finally { URL.revokeObjectURL(url); }
}

/** Reads the people written on photos of paper forms. Nothing is saved until the agent confirms. */
export async function scanForms(images: { mime: string; data: string }[]): Promise<ScannedPerson[]> {
    const { data, error } = await supabase.functions.invoke('outreach-scan-forms', { body: { images } });
    if (error) {
        let msg = 'Could not read the photos. Please try again.';
        try { const b = await (error as { context?: Response }).context?.json(); if (b?.error) msg = b.error; } catch { /* keep the plain message */ }
        if (/fetch|network|Failed to send/i.test(error.message || '') && msg.startsWith('Could not')) msg = 'No connection. Try again when you are online.';
        throw new Error(msg);
    }
    return ((data as { people?: ScannedPerson[] })?.people || []).map(p => ({ ...p, smartphone: p.smartphone === 'Unknown' ? '' : p.smartphone, sex: p.sex === 'Unknown' ? '' : p.sex }));
}
