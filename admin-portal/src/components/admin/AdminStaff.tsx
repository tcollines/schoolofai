import React, { useCallback, useEffect, useState } from 'react';
import { supabaseClient } from '../../lib/supabaseClient';
import { fullPhone, phoneHelp } from '../../lib/ugPhone';
import PhoneField from '../PhoneField';
import { Check, Copy, KeyRound, Loader2, Plus, UserCheck, UserX } from 'lucide-react';
import Pagination, { usePaged } from './Pagination';
import { Collapsible, DetailGrid, RecordRow } from './Compact';
import AdminAuthPrompt, { MissingDbNotice } from './AdminAuthPrompt';

interface Staff { id: string; user_id: string | null; staff_code: string; slug: string; display_name: string; role: string | null; phone: string | null; active: boolean; }
interface Client { name: string; email: string | null; phone: string | null; location: string | null; stage: string; joined: string; }
interface Funnel { id: string; name: string; slug: string; role: string | null; active: boolean; linked: boolean; clicks: number; registered: number; accounts: number; enrolled: number; recorded: number; live: number; completed: number; active_7d: number; by_course: Record<string, number>; by_location: Record<string, number>; }
interface GroupSize { week: string | null; cohort: string | null; learners: number; }
interface Hit { id: string; name: string; email: string; phone?: string | null; location?: string | null; agent_slug: string | null; }
interface Reg { id: string; created_at: string; full_name: string; email: string | null; phone: string; location?: string | null; course_title: string; campaign: string | null; status: string; registered_by_staff_id: string; }

const card = 'bg-white dark:bg-night-2 rounded-[22px]';
const input = 'w-full rounded-[12px] bg-white dark:bg-night-2 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand';

const slugify = (s: string) => s.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const isMissingTable = (m: string) => /schema cache|does not exist|could not find the table/i.test(m);
const isAuthError = (m: string) => /row-level security|permission denied|not authorized/i.test(m);

const ClientList: React.FC<{ clients: Client[] }> = ({ clients }) => {
    const paged = usePaged(clients);
    return (
        <div ref={paged.topRef}>
                                            <ul className="divide-y divide-stone-100 dark:divide-slate-800">
                                                {paged.rows.map((c, i) => (
                                                    <li key={i} className="py-2 flex flex-wrap items-center justify-between gap-2 text-sm">
                                                        <div className="min-w-0"><p className="font-medium truncate">{c.name || '(no name)'}</p><p className="text-xs text-stone-500 truncate">{[c.email, c.phone, c.location].filter(Boolean).join(' · ')}</p></div>
                                                        <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800">{c.stage}</span>
                                                    </li>
                                                ))}
                                            </ul>
            <Pagination paged={paged} />
        </div>
    );
};

const AdminStaff: React.FC = () => {
    const [staff, setStaff] = useState<Staff[]>([]);
    const [regs, setRegs] = useState<Reg[]>([]);
    const [loading, setLoading] = useState(true);
    const [needsAuth, setNeedsAuth] = useState(false);
    const [missingDb, setMissingDb] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [msg, setMsg] = useState<string | null>(null);
    const [adding, setAdding] = useState({ name: '', code: '', role: 'Outreach Mobilizer', phone: '' });
    const [linkEmail, setLinkEmail] = useState<Record<string, string>>({});
    const [copied, setCopied] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);
    const [funnel, setFunnel] = useState<Funnel[]>([]);
    const [groups, setGroups] = useState<GroupSize[]>([]);
    const [agentEmail, setAgentEmail] = useState('');
    const [days, setDays] = useState<number | null>(null);
    const [sortBy, setSortBy] = useState<'accounts' | 'registered' | 'completed' | 'live' | 'name'>('accounts');
    const [openAgent, setOpenAgent] = useState<string | null>(null);
    const [clients, setClients] = useState<Client[] | null>(null);
    const sinceIso = days ? new Date(Date.now() - days * 86400000).toISOString() : null;
    const totals = funnel.reduce((a, f) => ({ registered: a.registered + f.registered, accounts: a.accounts + f.accounts, recorded: a.recorded + f.recorded, completed: a.completed + f.completed }), { registered: 0, accounts: 0, recorded: 0, completed: 0 });
    const sortedFunnel = [...funnel].sort((a, b) => sortBy === 'name' ? a.name.localeCompare(b.name) : (b[sortBy] as number) - (a[sortBy] as number));
    const openClients = async (id: string) => {
        if (openAgent === id) { setOpenAgent(null); return; }
        setOpenAgent(id); setClients(null);
        const { data } = await supabaseClient.rpc('admin_agent_clients', { p_staff: id, p_since: sinceIso });
        setClients((data || []) as Client[]);
    };
    const [q, setQ] = useState('');
    const [hits, setHits] = useState<Hit[]>([]);
    const pagedHits = usePaged(hits, { resetKey: q });
    const pagedStaff = usePaged(staff);
    const pagedRegs = usePaged(regs);
    const pagedFunnel = usePaged(sortedFunnel, { resetKey: sortBy });

    const load = useCallback(async () => {
        setLoading(true);
        const s = await supabaseClient.from('staff_members').select('*').order('display_name');
        if (s.error) { if (isMissingTable(s.error.message)) setMissingDb(true); else { setError(s.error.message); if (isAuthError(s.error.message)) setNeedsAuth(true); } }
        else { setStaff((s.data || []) as Staff[]); setError(null); }
        const r = await supabaseClient.from('staff_registrations').select('*').order('created_at', { ascending: false }).limit(200);
        if (!r.error) setRegs((r.data || []) as Reg[]);
        const f = await supabaseClient.rpc('admin_agent_funnel', { p_since: days ? new Date(Date.now() - days * 86400000).toISOString() : null });
        if (!f.error && f.data) setFunnel(f.data as Funnel[]);
        const g = await supabaseClient.rpc('admin_group_sizes', { p_course: 'ai-fundamentals' });
        if (!g.error && g.data) setGroups(g.data as GroupSize[]);
        setLoading(false);
    }, [days]);
    useEffect(() => { void load(); }, [load]);

    const origin = window.location.origin.replace('admin.', '');
    const nameOf = (id: string) => staff.find(s => s.id === id)?.display_name || 'Unknown';

    const addStaff = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null); setMsg(null);
        const name = adding.name.trim();
        const code = (adding.code.trim() || `WSI-STF-${String(staff.length + 1).padStart(3, '0')}`).toUpperCase();
        if (name.length < 2) return setError('Please enter the staff member\'s name.');
        const phone = fullPhone(adding.phone);
        if (adding.phone.trim() && !phone) return setError(phoneHelp(adding.phone));
        setBusy(true);
        const { error: err } = await supabaseClient.from('staff_members').insert({ display_name: name, staff_code: code, slug: slugify(code), role: adding.role.trim() || 'Staff', phone });
        setBusy(false);
        if (err) {
            if (isAuthError(err.message)) setNeedsAuth(true);
            setError(/duplicate|unique/i.test(err.message) ? 'That staff code is already in use.' : err.message);
            return;
        }
        setAdding({ name: '', code: '', role: 'Outreach Mobilizer', phone: '' });
        setMsg(`${name} added. Link their login below so they can use the staff portal.`);
        await load();
    };

    useEffect(() => {
        if (q.trim().length < 2) { setHits([]); return; }
        const t = setTimeout(async () => {
            const { data, error: err } = await supabaseClient.rpc('admin_student_search', { p_q: q });
            if (!err && data) setHits(data as any);
        }, 300);
        return () => clearTimeout(t);
    }, [q]);

    const makeAgentFor = async (email: string) => {
        setError(null); setMsg(null); setBusy(true);
        const { data, error: err } = await supabaseClient.rpc('admin_make_agent', { p_email: email, p_role: 'Sales agent' });
        setBusy(false);
        if (err) { setError(err.message); return; }
        const d: any = data || {};
        if (!d.ok) { setError(d.message || 'Could not make that person an agent.'); return; }
        setMsg(`${d.name}: sign-up link ${origin}/join/${d.slug}`);
        await load();
        setHits(h => h.map(x => x.email === email ? { ...x, agent_slug: d.slug } : x));
    };

    const makeAgent = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null); setMsg(null);
        const email = agentEmail.trim();
        if (!email) return setError('Enter the email the student signed up with.');
        setBusy(true);
        const { data, error: err } = await supabaseClient.rpc('admin_make_agent', { p_email: email, p_role: 'Sales agent' });
        setBusy(false);
        if (err) { setError(err.message); if (isAuthError(err.message)) setNeedsAuth(true); return; }
        const d: any = data || {};
        if (!d.ok) { setError(d.message || 'Could not make that person an agent.'); return; }
        setMsg(`${d.name} is ${d.existing ? 'already ' : 'now '}a sales agent. Their sign-up link is ${origin}/join/${d.slug} and they manage clients at ${origin}/staff.`);
        setAgentEmail('');
        await load();
    };

    const toggleActive = async (s: Staff) => {
        const { error: err } = await supabaseClient.from('staff_members').update({ active: !s.active }).eq('id', s.id);
        if (err) { setError(err.message); if (isAuthError(err.message)) setNeedsAuth(true); return; }
        await load();
    };

    const linkLogin = async (s: Staff) => {
        const email = (linkEmail[s.id] || '').trim();
        if (!email) return setError('Enter the email the staff member signed up with.');
        setError(null); setMsg(null);
        const { data, error: err } = await supabaseClient.rpc('admin_link_staff', { p_staff_id: s.id, p_email: email });
        if (err) { setError(err.message); if (isAuthError(err.message)) setNeedsAuth(true); return; }
        const d: any = data || {};
        if (!d.ok) { setError(d.message || 'Could not link that login.'); return; }
        setMsg(`${s.display_name} can now sign in at /staff with ${email}.`);
        setLinkEmail(m => ({ ...m, [s.id]: '' }));
        await load();
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Staff & Referral Links</h1>
                <p className="text-sm text-stone-500 dark:text-slate-400">Manage who can register students and share links. Staff sign in at <span className="font-mono">/staff</span> with their normal login once you link it. Existing outreach registration is not affected.</p>
            </div>

            {missingDb && <MissingDbNotice />}
            {needsAuth && <AdminAuthPrompt onSignedIn={() => { setNeedsAuth(false); setError(null); void load(); }} />}
            {msg && <p role="status" className="text-sm rounded-[12px] bg-mint-soft dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 p-3">{msg}</p>}
            {error && !missingDb && <p role="alert" className="text-sm text-red-600">{error}</p>}

            <Collapsible title="Make a student a sales agent" summary="They keep their student account and get a personal link">
                <form onSubmit={makeAgent}>
                    <p className="text-xs text-stone-500 m-0">Enter the email they registered with: they get a personal sign-up link and the agent portal at <span className="font-mono">/staff</span> straight away.</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                        <input type="email" value={agentEmail} onChange={e => setAgentEmail(e.target.value)} placeholder="Student's email" className={`${input} max-w-sm`} />
                        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] text-sm font-semibold bg-brand hover:bg-brand-mid text-white disabled:opacity-60"><UserCheck size={16} /> Make agent</button>
                    </div>
                </form>
            </Collapsible>

            <Collapsible title="Find students and give them a personal link" summary="Search everyone with an account, then press Make agent">
                <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search by name, email, phone or location" className={`${input} max-w-sm`} />
                <div ref={pagedHits.topRef} />
                <div className="mt-2 grid gap-2">
                    {pagedHits.rows.map(h => (
                        <RecordRow
                            key={h.id}
                            title={h.name || '(no name)'}
                            sub={[h.email, h.phone, h.location].filter(Boolean).join(' · ')}
                            chip={h.agent_slug ? <span className="text-xs text-mint font-semibold">Agent</span> : undefined}
                            action={h.agent_slug
                                ? <button onClick={async () => { await navigator.clipboard.writeText(`${origin}/join/${h.agent_slug}`); setCopied(h.id); setTimeout(() => setCopied(null), 1500); }} className="inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-[12px] text-xs font-medium border border-stone-200 dark:border-slate-700">{copied === h.id ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}</button>
                                : <button onClick={() => makeAgentFor(h.email)} disabled={busy} className="px-3 min-h-[44px] rounded-[12px] text-xs font-semibold bg-brand hover:bg-brand-mid text-white disabled:opacity-60">Make agent</button>}
                        />
                    ))}
                    {q.trim().length >= 2 && hits.length === 0 && <p className="py-2 text-sm text-stone-500 m-0">No students found.</p>}
                </div>
                <Pagination paged={pagedHits} />
            </Collapsible>

            <Collapsible title="Agent performance" summary={`${totals.registered} registered, ${totals.accounts} accounts, ${totals.recorded} studying, ${totals.completed} completed (all agents)`}>
                <p className="text-xs text-stone-500 m-0">Clients each agent brought in during the period, and where they are now. The same agents are on the Agents tab.</p>
                <div className="flex flex-wrap gap-2 mt-3">
                    <div className="inline-flex rounded-[12px] border border-stone-300 dark:border-slate-700 overflow-hidden text-xs font-semibold" role="group" aria-label="Period">
                        {([[7, '7 days'], [30, '30 days'], [null, 'All time']] as [number | null, string][]).map(([d, l]) => (
                            <button key={l} onClick={() => setDays(d)} aria-pressed={days === d} className={`px-3 min-h-[44px] ${days === d ? 'bg-brand text-white' : 'bg-white dark:bg-night-2'}`}>{l}</button>
                        ))}
                    </div>
                    <select value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="rounded-[12px] bg-white dark:bg-night-2 px-2 min-h-[44px] text-xs font-semibold" aria-label="Sort agents by">
                        <option value="accounts">Most accounts</option><option value="registered">Most registered</option><option value="completed">Most completed</option><option value="live">Most live attendees</option><option value="name">Name</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4">
                    {([['Registered', totals.registered], ['Accounts', totals.accounts], ['Studying', totals.recorded], ['Completed', totals.completed]] as [string, number][]).map(([l, n]) => (
                        <div key={l} className="rounded-[14px] bg-violet-50 dark:bg-violet-950/30 p-3"><p className="text-xs text-stone-500 m-0">{l} (all agents)</p><p className="text-2xl font-extrabold m-0">{n}</p></div>
                    ))}
                </div>

                <div ref={pagedFunnel.topRef} className="mt-4 grid gap-2.5">
                    {pagedFunnel.rows.map(f => {
                        const max = Math.max(1, f.registered, f.accounts);
                        const rows: [string, number][] = [['Link clicks', f.clicks], ['Registered', f.registered], ['Accounts', f.accounts], ['In Fundamentals of AI', f.enrolled], ['Recorded lessons', f.recorded], ['Joined live', f.live], ['Active 7d', f.active_7d], ['Completed', f.completed]];
                        return (
                            <div key={f.id} className={f.active ? '' : 'opacity-50'}>
                                <RecordRow
                                    title={f.name}
                                    chip={<span className="text-xs font-normal text-stone-500 truncate">{f.role}</span>}
                                    value={f.registered}
                                    valueLabel="Registered"
                                    more={
                                        <div>
                                            <p className="m-0 text-xs text-stone-500 break-all">{origin}/join/{f.slug}</p>
                                            <div className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-2">
                                                {rows.map(([l, n]) => (
                                                    <div key={l}>
                                                        <div className="flex justify-between text-xs"><span className="text-stone-500">{l}</span><span className="font-semibold">{n}</span></div>
                                                        <div className="h-1.5 rounded-full bg-stone-100 dark:bg-slate-800 mt-1"><div className="h-1.5 rounded-full bg-violet-500" style={{ width: `${Math.min(100, (n / max) * 100)}%` }} /></div>
                                                    </div>
                                                ))}
                                            </div>
                                            {f.by_location && Object.keys(f.by_location).length > 0 && <p className="mt-2 mb-0 text-xs text-stone-500">Locations: {Object.entries(f.by_location).map(([c, n]) => `${c} ${n}`).join(' · ')}</p>}
                                            <button onClick={() => openClients(f.id)} className="mt-3 px-3 min-h-[44px] rounded-[12px] text-xs font-semibold border border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800">{openAgent === f.id ? 'Hide clients' : 'View clients'}</button>
                                            {openAgent === f.id && (
                                                <div className="mt-3 border-t border-stone-100 dark:border-slate-800 pt-3">
                                                    {clients === null ? <p className="text-sm text-stone-500 m-0">Loading...</p> : clients.length === 0 ? <p className="text-sm text-stone-500 m-0">No clients in this period.</p> : (
                                                        <ClientList clients={clients} />
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    }
                                />
                            </div>
                        );
                    })}
                    {funnel.length === 0 && <p className="text-sm text-stone-500 m-0">No agents yet.</p>}
                </div>
                <Pagination paged={pagedFunnel} />
            </Collapsible>

            <Collapsible title="Cohorts and weekly groups" summary={groups.length ? `${groups.length} groups` : 'No data yet'}>
                <p className="text-xs text-stone-500 m-0">A learner joins the first week whose opening class has not started when they enrol. Reminders follow the group; everyone can join any class.</p>
                <ul className="mt-3 text-sm divide-y divide-stone-100 dark:divide-slate-800 p-0 list-none">
                    {groups.map((g, i) => (
                        <li key={i} className="py-2 flex justify-between"><span>{g.week ? `${g.cohort} · week of ${new Date(g.week + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })}` : 'Waiting for the next live week to be scheduled'}</span><span className="font-semibold">{g.learners} learners</span></li>
                    ))}
                    {groups.length === 0 && <li className="py-2 text-stone-500">No data yet.</li>}
                </ul>
            </Collapsible>

            <Collapsible title="Add a staff member" summary="Name, staff code, role and phone">
                <form onSubmit={addStaff}>
                    <div className="grid md:grid-cols-4 gap-3">
                        <input value={adding.name} onChange={e => setAdding(a => ({ ...a, name: e.target.value }))} placeholder="Full name *" className={input} />
                        <input value={adding.code} onChange={e => setAdding(a => ({ ...a, code: e.target.value }))} placeholder="Staff code (auto if empty)" className={input} />
                        <input value={adding.role} onChange={e => setAdding(a => ({ ...a, role: e.target.value }))} placeholder="Role" className={input} />
                        <PhoneField value={adding.phone} onChange={v => setAdding(a => ({ ...a, phone: v }))} ariaLabel="Phone" className={input} />
                    </div>
                    <button type="submit" disabled={busy} className="mt-3 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-[12px] text-sm font-semibold bg-brand hover:bg-brand-mid text-white disabled:opacity-60"><Plus size={16} /> Add staff member</button>
                </form>
            </Collapsible>

            <Collapsible title="Staff" summary={`${staff.length} staff, ${staff.filter(x => x.active).length} active`} defaultOpen>
                {loading ? <div className="flex items-center gap-2 text-stone-500"><Loader2 className="animate-spin" size={18} /> Loading...</div> : (
                    <>
                    <div ref={pagedStaff.topRef} />
                    <div className="grid gap-2.5">
                        {pagedStaff.rows.map(s => {
                            const link = `${origin}/r/${s.slug}`;
                            return (
                                <div key={s.id} className={s.active ? '' : 'opacity-60'}>
                                    <RecordRow
                                        title={s.display_name}
                                        sub={`${s.staff_code}${s.role ? ` · ${s.role}` : ''}`}
                                        chip={s.user_id
                                            ? <span className="inline-flex items-center gap-1 text-[11px] text-mint dark:text-emerald-400"><UserCheck size={12} /> Login linked</span>
                                            : <span className="inline-flex items-center gap-1 text-[11px] text-amber-700 dark:text-amber-400"><UserX size={12} /> No login</span>}
                                        action={<button onClick={async () => { await navigator.clipboard.writeText(link); setCopied(s.id); setTimeout(() => setCopied(null), 1500); }} className="inline-flex items-center gap-1.5 px-2.5 min-h-[44px] rounded-[12px] text-xs font-medium border border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800">{copied === s.id ? <><Check size={14} /> Copied</> : <><Copy size={14} /> Copy link</>}</button>}
                                        more={
                                            <div className="space-y-3">
                                                <p className="m-0 text-xs text-stone-500 break-all">{link}</p>
                                                <p className="m-0 text-xs text-stone-500 break-all">Quick sign-up form: {origin}/join/{s.slug}</p>
                                                <p className="m-0 text-xs">{s.user_id
                                                    ? <span className="inline-flex items-center gap-1 text-mint dark:text-emerald-400"><UserCheck size={13} /> Login linked, can use the staff portal</span>
                                                    : <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400"><UserX size={13} /> No login linked yet</span>}</p>
                                                <button onClick={() => toggleActive(s)} className="px-3 min-h-[44px] rounded-[12px] text-xs font-medium border border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800">{s.active ? 'Deactivate' : 'Activate'}</button>
                                                {s.active && (
                                                    <div className="flex flex-wrap gap-2">
                                                        <input type="email" value={linkEmail[s.id] || ''} onChange={e => setLinkEmail(m => ({ ...m, [s.id]: e.target.value }))} placeholder={s.user_id ? 'Change linked login (email)' : "Staff member's login email"} className={`${input} max-w-xs`} />
                                                        <button onClick={() => linkLogin(s)} className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-[12px] text-sm font-medium bg-slate-800 hover:bg-slate-700 text-white"><KeyRound size={15} /> {s.user_id ? 'Re-link login' : 'Link login'}</button>
                                                    </div>
                                                )}
                                            </div>
                                        }
                                    />
                                </div>
                            );
                        })}
                        {staff.length === 0 && <p className="py-4 text-sm text-stone-500 m-0">No staff members yet.</p>}
                    </div>
                    <Pagination paged={pagedStaff} />
                    </>
                )}
                <p className="text-xs text-stone-500 mt-3 mb-0">To give someone portal access: they register on the website with their email first, then enter that email here.</p>
            </Collapsible>

            <Collapsible title="Students registered by staff" summary={`${regs.length} students`}>
                <div ref={pagedRegs.topRef} className="grid gap-2.5">
                    {pagedRegs.rows.map(r => (
                        <RecordRow
                            key={r.id}
                            title={r.full_name}
                            sub={`${new Date(r.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} · ${nameOf(r.registered_by_staff_id)}`}
                            chip={<span className={`shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full ${r.status === 'account_created' ? 'bg-mint-soft text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{r.status === 'account_created' ? 'Account created' : 'Waiting to sign up'}</span>}
                            more={
                                <DetailGrid items={[
                                    { label: 'Phone', value: r.phone ? `+${r.phone}` : null },
                                    { label: 'Email', value: r.email },
                                    { label: 'Location', value: r.location },
                                    { label: 'Programme', value: r.course_title },
                                    { label: 'Campaign', value: r.campaign },
                                    { label: 'Registered by', value: nameOf(r.registered_by_staff_id) },
                                ]} />
                            }
                        />
                    ))}
                    {regs.length === 0 && <p className="py-4 text-stone-500 m-0">No students registered by staff yet.</p>}
                </div>
                <Pagination paged={pagedRegs} />
            </Collapsible>
        </div>
    );
};

export default AdminStaff;
