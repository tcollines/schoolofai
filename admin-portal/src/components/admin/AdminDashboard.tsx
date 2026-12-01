import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarClock, Loader2, RefreshCw, Users, Phone } from 'lucide-react';
import { Collapsible, DetailGrid, RecordRow } from './Compact';
import { supabaseClient } from '../../lib/supabaseClient';
import { GLOSSARY, PersonRow, computePeopleMetrics, dailyRegistrations, loadPeople, pct, registeredLast7, registeredToday } from '../../lib/peopleMetrics';

interface Summary {
    students: number; new_today: number; new_7d: number; active_7d: number; enrolled: number; certificates: number; installs: number; live_joined: number;
    next_session: { title: string; starts_at: string; meet_link: string | null } | null; sessions_ahead: number;
    reminders_7d: number; opted_out: number; agents: number; agent_regs_7d: number; leads_7d: number; signups_daily: number[];
}
interface Agent { name: string; registered: number; accounts: number; completed: number; active: boolean; }
interface TrafficMini { total_visits?: number; total_page_views: number; unique_visitors: number; welile_tech_clicks: number; welile_tech_unique: number; live_link_clicks: number; app_launches: number; }

const card = 'bg-white dark:bg-night-2 rounded-[22px]';
const when = (iso: string) => new Date(iso).toLocaleString('en-GB', { weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Kampala' }) + ' EAT';

/** Landing page for admins: a summary of everything happening, as cards that open the right page. */
const AdminDashboard: React.FC = () => {
    const [s, setS] = useState<Summary | null>(null);
    const [rows, setRows] = useState<PersonRow[]>([]);
    const [agents, setAgents] = useState<Agent[]>([]);
    const [traffic, setTraffic] = useState<TrafficMini | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const load = useCallback(async () => {
        setLoading(true);
        const [a, b, c, d] = await Promise.all([
            supabaseClient.rpc('admin_dashboard'),
            loadPeople(),
            supabaseClient.rpc('admin_agent_funnel', { p_since: null }),
            supabaseClient.rpc('admin_site_analytics', { p_days: 30 })
        ]);
        if (a.error) setError(a.error.message); else { setError(null); setS(a.data as Summary); }
        if (!b.error) setRows(b.rows);
        if (!c.error && c.data) setAgents(c.data as Agent[]);
        if (!d.error && d.data && (d.data as any).overview) setTraffic((d.data as any).overview as TrafficMini);
        setLoading(false);
    }, []);
    useEffect(() => { void load(); const t = window.setInterval(() => { if (!document.hidden) void load(); }, 300000); return () => window.clearInterval(t); }, [load]);

    const m = useMemo(() => computePeopleMetrics(rows), [rows]);
    const regToday = useMemo(() => registeredToday(rows), [rows]);
    const regWeek = useMemo(() => registeredLast7(rows), [rows]);
    const daily = useMemo(() => dailyRegistrations(rows, 14), [rows]);
    const topAgents = useMemo(() => [...agents].filter(a => a.active).sort((x, y) => y.registered - x.registered || y.accounts - x.accounts).slice(0, 5), [agents]);
    const max = Math.max(1, ...daily.map(x => x.n));
    // Same groups, same words, same numbers as the People page. Registered = Online + Needs a call; Online = Has an account + Invite pending.
    const funnel: { id: 'all' | 'online' | 'account' | 'invite' | 'notStarted' | 'studying' | 'live' | 'completed' | 'call' | 'paid'; n: number }[] = [
        { id: 'all', n: m.registered },
        { id: 'online', n: m.online },
        { id: 'account', n: m.hasAccount },
        { id: 'invite', n: m.invitePending },
        { id: 'notStarted', n: m.notStarted },
        { id: 'studying', n: m.studying },
        { id: 'live', n: m.joinedLive },
        { id: 'completed', n: m.completed },
        { id: 'call', n: m.needsCall },
        { id: 'paid', n: m.paid },
    ];

    const today = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Kampala' });

    return (
        <div className="flex flex-col gap-[18px]">
            <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-[260px]">
                    <h1 className="m-0 text-[28px] font-extrabold tracking-[-0.02em]">Dashboard</h1>
                    <p className="m-0 mt-1 text-[13px] text-[#6B6680] dark:text-slate-400">{today} · refreshes every 5 minutes</p>
                </div>
                <button onClick={() => void load()} className="press h-11 px-4 rounded-[12px] bg-white dark:bg-night-2 text-[13px] font-bold inline-flex items-center gap-2"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} />Refresh</button>
            </div>

            {error && <p role="alert" className="m-0 rounded-[14px] bg-[#FDECE8] text-[#A3321F] p-3.5 text-[14px]">{error}</p>}
            {!s && !error && <div className="flex items-center gap-2 text-[#6B6680]"><Loader2 className="animate-spin" size={18} /> Loading…</div>}

            {s && (
                <>
                    <section className="relative overflow-hidden rounded-[24px] bg-brand text-white px-6 sm:px-7 py-6 flex flex-wrap items-center gap-5">
                        <span aria-hidden="true" className="absolute -right-16 -top-24 w-[280px] h-[280px] rounded-full bg-brand-mid" />
                        <div className="relative flex-1 min-w-[280px]">
                            <p className="m-0 text-[12px] font-extrabold tracking-[0.12em] uppercase text-[#D9CCFF]">Today</p>
                            <h2 className="m-0 mt-1.5 text-[22px] sm:text-[24px] font-extrabold tracking-[-0.02em]">
                                {regToday} new {regToday === 1 ? 'registration' : 'registrations'} today{s.next_session ? ` · next live class ${when(s.next_session.starts_at)}` : ''}
                            </h2>
                            <p className="m-0 mt-1.5 text-[14px] text-[#E6DEFF]">{m.followUpNew} {m.followUpNew === 1 ? 'person has' : 'people have'} no email and still {m.followUpNew === 1 ? 'needs' : 'need'} a call.</p>
                        </div>
                        <div className="relative flex flex-wrap gap-2.5">
                            <Link to="/people?stage=call" className="press h-11 px-4 rounded-[12px] bg-white text-brand text-[13px] font-extrabold inline-flex items-center gap-2 no-underline"><Phone size={15} />Call them</Link>
                            {s.next_session?.meet_link
                                ? <a href={s.next_session.meet_link} target="_blank" rel="noreferrer" className="press h-11 px-4 rounded-[12px] bg-lime-200 text-ink text-[13px] font-extrabold inline-flex items-center gap-2 no-underline"><CalendarClock size={15} />Open live class</a>
                                : <Link to="/learning?tab=live" className="press h-11 px-4 rounded-[12px] bg-lime-200 text-ink text-[13px] font-extrabold inline-flex items-center gap-2 no-underline"><CalendarClock size={15} />Live classes</Link>}
                        </div>
                    </section>

                    <Link to="/people" className={`${card} p-4 flex items-center gap-3 no-underline text-inherit press`}>
                        <span className="w-10 h-10 rounded-[12px] flex items-center justify-center bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300 shrink-0"><Users size={19} /></span>
                        <span className="flex-1 min-w-0">
                            <span className="block text-[16px] font-extrabold">See the people numbers</span>
                            <span className="block text-[13px] text-[#6B6680] dark:text-slate-400">{m.registered} {GLOSSARY.all.label.toLowerCase()} · {m.studying} {GLOSSARY.studying.label.toLowerCase()} · {m.completed} {GLOSSARY.completed.label.toLowerCase()} · {m.paid} {GLOSSARY.paid.label.toLowerCase()}</span>
                        </span>
                        <ArrowUpRight size={18} className="text-brand dark:text-violet-300 shrink-0" />
                    </Link>

                    <Collapsible title="Registrations" summary={`${regToday} today · ${regWeek} in last 7 days`}>
                        <div className="grid grid-cols-2 gap-2.5 mb-4">
                            <div className="rounded-[14px] bg-panel dark:bg-night-3/60 p-3"><p className="m-0 text-[11px] font-bold text-[#6B6680] dark:text-slate-400">{GLOSSARY.all.label}</p><p className="m-0 mt-0.5 text-[20px] font-extrabold tabular-nums">{m.registered}</p></div>
                            <div className="rounded-[14px] bg-panel dark:bg-night-3/60 p-3"><p className="m-0 text-[11px] font-bold text-[#6B6680] dark:text-slate-400">Today · last 7 days</p><p className="m-0 mt-0.5 text-[20px] font-extrabold tabular-nums">{regToday} · {regWeek}</p></div>
                        </div>
                        <p className="m-0 mb-2 text-[13px] font-bold">New registrations, last 14 days</p>
                        <div className="min-h-[140px] h-[140px] flex items-end gap-1.5" role="img" aria-label="New registrations per day, last 14 days (Kampala days)">
                            {daily.map(({ d, n }, i, arr) => (
                                <div key={d} title={`${d}: ${n}`} className={`flex-1 rounded-t-[6px] rounded-b-[3px] ${i === arr.length - 1 ? 'bg-brand' : 'bg-[#C9B8F5] dark:bg-brand-mid'}`} style={{ height: `${Math.max(4, (n / max) * 100)}%`, opacity: n ? 1 : 0.4 }} />
                            ))}
                        </div>
                    </Collapsible>

                    <Collapsible title="People: where everyone is" summary="Tap a line to see those people">
                        <div className="flex items-center justify-between gap-2 mb-1">
                            <p className="m-0 text-[12px] text-[#6B6680] dark:text-slate-400">Registered = Online + Needs a call. Online = Has an account + Invite pending.</p>
                            <Link to="/people" className="press h-9 px-3 rounded-[10px] bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300 text-[12px] font-extrabold inline-flex items-center gap-1.5 no-underline shrink-0">Open <ArrowUpRight size={14} /></Link>
                        </div>
                        <div className="flex flex-col gap-1 mt-2">
                            {funnel.map(f => (
                                <Link key={f.id} to={f.id === 'all' ? '/people' : `/people?stage=${f.id}`} title={GLOSSARY[f.id].definition} className="grid grid-cols-[minmax(0,150px)_minmax(0,1fr)_48px] items-center gap-3 rounded-[12px] px-2 py-2 -mx-2 hover:bg-panel dark:hover:bg-night-3/60 no-underline text-inherit">
                                    <span className="text-[13px] text-[#4A4560] dark:text-slate-300 truncate">{GLOSSARY[f.id].label}</span>
                                    <span className="h-2.5 rounded-full bg-[#F1EFF6] dark:bg-night-3 overflow-hidden"><span className={`block h-full rounded-full ${f.id === 'completed' || f.id === 'paid' ? 'bg-lime-500' : f.id === 'call' ? 'bg-amber-400' : 'bg-[#9C7BF0]'}`} style={{ width: `${Math.min(100, (f.n / Math.max(1, m.registered)) * 100)}%` }} /></span>
                                    <span className="text-[13px] font-extrabold text-right tabular-nums">{f.n}</span>
                                </Link>
                            ))}
                        </div>
                        <div className="mt-4 pt-3 border-t border-[#F4F2F9] dark:border-night-3">
                            <DetailGrid items={[
                                { label: 'Active in last 7 days', value: s.active_7d },
                                { label: 'Certificates issued', value: s.certificates },
                                { label: 'Paid, share of registered', value: `${pct(m.paid, m.registered)}%` },
                                { label: 'Joined a live class', value: m.joinedLive },
                                { label: 'Live classes ahead', value: s.sessions_ahead },
                                { label: 'Reminders, last 7 days', value: `${s.reminders_7d} · ${s.opted_out} opted out` },
                            ]} />
                        </div>
                    </Collapsible>

                    <Collapsible title="Traffic and Welile Tech" summary={traffic ? `${traffic.unique_visitors} unique visitors · 30 days` : 'No traffic data yet'}>
                        {traffic ? (
                            <div className="grid grid-cols-2 gap-2.5">
                                {[
                                    ['Visits', traffic.total_visits ?? traffic.total_page_views],
                                    ['Unique visitors', traffic.unique_visitors],
                                    ['welile.com clicks', traffic.welile_tech_clicks],
                                    ['App installs (all time)', s.installs],
                                ].map(([l, v]) => (
                                    <div key={String(l)} className="rounded-[14px] bg-panel dark:bg-night-3/60 p-3"><p className="m-0 text-[11px] font-bold text-[#6B6680] dark:text-slate-400">{l}</p><p className="m-0 mt-0.5 text-[20px] font-extrabold tabular-nums">{v}</p></div>
                                ))}
                            </div>
                        ) : <p className="m-0 text-[13px] text-[#6B6680]">No traffic data yet.</p>}
                        <Link to="/analytics" className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand dark:text-violet-300 no-underline hover:underline">Open Traffic & Clicks <ArrowUpRight size={14} /></Link>
                    </Collapsible>

                    <Collapsible title="Top agents" summary={`${s.agents} active agents · ${s.agent_regs_7d} registrations this week · ${s.leads_7d} link sign-ups`}>
                        <div className="flex items-center gap-3 text-[13px] font-bold mb-3">
                            <Link to="/agents" className="text-brand dark:text-violet-300 no-underline hover:underline">Monitor</Link>
                            <Link to="/staff" className="text-[#6B6680] no-underline hover:underline">Manage</Link>
                        </div>
                        <div className="flex flex-col gap-2">
                            {topAgents.map(a => (
                                <RecordRow
                                    key={a.name}
                                    title={a.name}
                                    sub={`${a.accounts} accounts`}
                                    value={a.registered}
                                    valueLabel="Registered"
                                    more={<DetailGrid items={[{ label: 'Registered', value: a.registered }, { label: 'Accounts', value: a.accounts }, { label: 'Done', value: a.completed }]} />}
                                />
                            ))}
                            {topAgents.length === 0 && <p className="m-0 text-[13px] text-[#6B6680]">No agents yet. Make a student an agent in Staff & Links.</p>}
                        </div>
                    </Collapsible>

                    <Collapsible title="Who needs what" summary={`${m.needsCall} ${GLOSSARY.call.label.toLowerCase()} · ${m.invitePending} ${GLOSSARY.invite.label.toLowerCase()} · ${m.notStarted} ${GLOSSARY.notStarted.label.toLowerCase()}`}>
                        <p className="m-0 text-[12px] text-[#6B6680] dark:text-slate-400">The Welile team turns registrations into studying students, then paying students.</p>
                        <div className="grid grid-cols-3 gap-2.5 mt-3 text-center">
                            <Link to="/people?stage=call" className="rounded-[14px] bg-[#FFF4CC] text-[#5C4400] p-3 no-underline"><p className="m-0 text-[22px] font-extrabold">{m.needsCall}</p><p className="m-0 text-[11px] font-semibold">{GLOSSARY.call.label}</p></Link>
                            <Link to="/people?stage=invite" className="rounded-[14px] bg-brand-soft dark:bg-night-3 text-brand-ink dark:text-violet-200 p-3 no-underline"><p className="m-0 text-[22px] font-extrabold">{m.invitePending}</p><p className="m-0 text-[11px] font-semibold">{GLOSSARY.invite.label}</p></Link>
                            <Link to="/people?stage=notStarted" className="rounded-[14px] bg-mint-soft text-[#0F5A35] p-3 no-underline"><p className="m-0 text-[22px] font-extrabold">{m.notStarted}</p><p className="m-0 text-[11px] font-semibold">{GLOSSARY.notStarted.label}</p></Link>
                        </div>
                        <p className="m-0 mt-3 text-[12px] text-[#6B6680] dark:text-slate-400">Of the {m.needsCall} who need a call: {m.followUpNew} not called yet · {m.followUpContacted} contacted · {m.followUpInterested} interested · {m.followUpConverted} converted</p>
                        <div className="mt-3 rounded-[16px] bg-night text-white p-3.5 flex items-center gap-3">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F0533A] shrink-0" aria-hidden="true" />
                            <span className="flex-1 min-w-0 text-[13px] leading-snug"><strong>Next live class</strong><br /><span className="text-[#C9C3E6]">{s.next_session ? `${s.next_session.title}, ${when(s.next_session.starts_at)}` : 'None scheduled yet'}</span></span>
                            <Link to="/learning?tab=live" className="press h-9 px-3 rounded-[10px] bg-lime-200 text-ink text-[12px] font-extrabold inline-flex items-center no-underline shrink-0">Open</Link>
                        </div>
                    </Collapsible>
                </>
            )}
        </div>
    );
};

export default AdminDashboard;
