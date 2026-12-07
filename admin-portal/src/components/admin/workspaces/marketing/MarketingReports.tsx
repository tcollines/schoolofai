import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2, MessageCircle, Phone, RefreshCw } from 'lucide-react';
import {
    addDay, addMonth, callUrl, kampalaDay, loadAgentPeople, loadDaySummary, monthEnd, monthStart, phoneDigits, todayDay, weekStart, whatsappUrl,
    type AgentPerson, type DaySummary,
} from '../../../../lib/marketingAgents';
import { startStudyingMessage } from '../../frontDeskUi';
import { Avatar, BackBar, useDeskPageSize, Card, Empty, ErrorBox } from './agentUi';
import { PagedList } from '../../Pagination';
import { useAgentsData } from './useAgentsData';

export type Kind = 'day' | 'week' | 'month';
export const KINDS: { id: Kind; label: string }[] = [{ id: 'day', label: 'Daily' }, { id: 'week', label: 'Weekly' }, { id: 'month', label: 'Monthly' }];


/** Switch between the two COO reports: the whole-school overview and registrations by agent. */
export const ReportSwitch: React.FC<{ active: 'overview' | 'agents'; onPick: (v: 'overview' | 'agents') => void }> = ({ active, onPick }) => (
    <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Which report">
        {([['overview', 'School overview'], ['agents', 'Registrations by agent']] as const).map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={active === id} onClick={() => onPick(id)}
                className={`press min-h-[48px] rounded-[16px] border-0 cursor-pointer text-[15px] font-extrabold ${active === id ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>{label}</button>
        ))}
    </div>
);

const fmt = (day: string, o: Intl.DateTimeFormatOptions) => new Date(`${day}T12:00:00Z`).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });

/** First day, last day and a friendly label for the period the person is looking at. Weeks run Monday to Sunday. */
export function periodOf(kind: Kind, anchor: string) {
    const today = todayDay();
    if (kind === 'day') {
        return { from: anchor, to: anchor, label: anchor === today ? `Today, ${fmt(anchor, { weekday: 'short', day: 'numeric', month: 'short' })}` : fmt(anchor, { weekday: 'long', day: 'numeric', month: 'short', year: 'numeric' }) };
    }
    if (kind === 'week') {
        const from = weekStart(anchor); const to = addDay(from, 6);
        return { from, to, label: `${fmt(from, { day: 'numeric', month: 'short' })} to ${fmt(to, { day: 'numeric', month: 'short' })}${from === weekStart(today) ? ' (this week)' : ''}` };
    }
    const from = monthStart(anchor); const to = monthEnd(anchor);
    return { from, to, label: fmt(from, { month: 'long', year: 'numeric' }) };
}

const sum = (rows: DaySummary[], k: keyof Pick<DaySummary, 'total_registered' | 'field_registered' | 'link_signups' | 'accounts_opened' | 'waiting_signup'>) => rows.reduce((t, r) => t + (r[k] || 0), 0);

const Stat: React.FC<{ value: React.ReactNode; label: string; tone?: string }> = ({ value, label, tone = '' }) => (
    <div className="flex-1 min-w-0 text-center">
        <span className={`block text-[26px] leading-none font-extrabold tabular-nums ${tone}`}>{value}</span>
        <span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">{label}</span>
    </div>
);

/**
 * Marketing desk > Reports. One page each for Daily, Weekly (Monday to Sunday) and Monthly:
 * every agent with how many people they registered and how (agent portal or their link), then the people themselves,
 * one tap to call or message each. State is kept in the address: rp (daily/weekly/monthly), rd (the day), ra (the agent).
 */
const MarketingReports: React.FC<{ onSwitch?: (v: 'overview' | 'agents') => void }> = ({ onSwitch }) => {
    const pageSize = useDeskPageSize();
    const [params, setParams] = useSearchParams();
    const kind: Kind = (['day', 'week', 'month'] as string[]).includes(params.get('rp') || '') ? (params.get('rp') as Kind) : 'day';
    const today = todayDay();
    const rd = params.get('rd') || '';
    const anchor = /^\d{4}-\d{2}-\d{2}$/.test(rd) && rd <= today ? rd : today;
    const agentId = params.get('ra');
    const { from, to, label } = periodOf(kind, anchor);
    const isCurrent = to >= today;

    const { agents, loading: agentsLoading } = useAgentsData();
    const [rows, setRows] = useState<DaySummary[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'reports');
        Object.entries(patch).forEach(([k, v]) => { if (v === null) next.delete(k); else next.set(k, v); });
        setParams(next);
        window.scrollTo({ top: 0 });
    };
    const shift = (n: number) => {
        const a = kind === 'day' ? addDay(anchor, n) : kind === 'week' ? addDay(anchor, 7 * n) : addMonth(anchor, n);
        go({ rd: a >= today ? null : a, ra: null });
    };

    const load = useCallback(async (force = false) => {
        setLoading(true);
        const r = await loadDaySummary(from, force);
        if (r.ok) { setRows(r.data || []); setError(null); } else setError(r.error || 'Could not load the report.');
        setLoading(false);
    }, [from]);
    useEffect(() => { void load(); }, [load]);

    const inRange = useMemo(() => rows.filter(r => r.reg_date >= from && r.reg_date <= to), [rows, from, to]);
    const perAgent = useMemo(() => {
        const m = new Map<string, { id: string; name: string; total: number; portal: number; link: number; accounts: number; waiting: number }>();
        agents.forEach(a => m.set(a.id, { id: a.id, name: a.name, total: 0, portal: 0, link: 0, accounts: 0, waiting: 0 }));
        inRange.forEach(r => {
            const e = m.get(r.staff_id) || { id: r.staff_id, name: r.field_officer, total: 0, portal: 0, link: 0, accounts: 0, waiting: 0 };
            e.total += r.total_registered; e.portal += r.field_registered; e.link += r.link_signups; e.accounts += r.accounts_opened; e.waiting += r.waiting_signup;
            m.set(r.staff_id, e);
        });
        return Array.from(m.values()).sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
    }, [agents, inRange]);

    const busy = loading || agentsLoading;

    if (agentId) {
        const who = perAgent.find(a => a.id === agentId);
        return <AgentPeople key={`${agentId}:${from}:${to}`} staffId={agentId} name={who?.name || 'Agent'} from={from} to={to} label={label} onBack={() => go({ ra: null })} />;
    }

    return (
        <div className="flex flex-col gap-3">
            {onSwitch && <ReportSwitch active="agents" onPick={onSwitch} />}
            <div className="flex items-center gap-3">
                <h2 className="m-0 flex-1 text-[22px] font-extrabold tracking-[-0.01em]">Reports</h2>
                <button type="button" onClick={() => void load(true)} aria-label="Refresh" className="press w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer">
                    {busy ? <Loader2 size={20} className="animate-spin" /> : <RefreshCw size={20} />}
                </button>
            </div>

            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Report type">
                {KINDS.map(k => (
                    <button key={k.id} type="button" role="tab" aria-selected={kind === k.id} onClick={() => go({ rp: k.id, rd: null, ra: null })}
                        className={`press min-h-[52px] rounded-[16px] border-0 cursor-pointer text-[16px] font-extrabold ${kind === k.id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>
                        {k.label}
                    </button>
                ))}
            </div>

            <div className="flex items-center gap-2">
                <button type="button" onClick={() => shift(-1)} aria-label="Earlier" className="press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer"><ChevronLeft size={24} /></button>
                <p className="m-0 flex-1 min-w-0 text-center text-[17px] font-extrabold leading-tight">{label}</p>
                <button type="button" onClick={() => shift(1)} disabled={isCurrent} aria-label="Later" className="press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer disabled:opacity-30"><ChevronRight size={24} /></button>
            </div>

            {error && <ErrorBox>{error}</ErrorBox>}

            <Card>
                <div className="flex items-end gap-2">
                    <Stat value={busy ? '...' : sum(inRange, 'total_registered')} label="People registered" tone="text-brand dark:text-violet-300" />
                    <Stat value={busy ? '...' : sum(inRange, 'field_registered')} label="By agent" />
                    <Stat value={busy ? '...' : sum(inRange, 'link_signups')} label="By link" />
                </div>
                <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 flex items-end gap-2">
                    <Stat value={busy ? '...' : sum(inRange, 'accounts_opened')} label="Account opened" tone="text-emerald-700 dark:text-emerald-400" />
                    <Stat value={busy ? '...' : sum(inRange, 'waiting_signup')} label="Not signed up yet" tone="text-amber-700 dark:text-amber-400" />
                </div>
            </Card>

            <p className="m-0 text-[14px] text-[#6B6680] dark:text-slate-400">
                "By agent" means the agent registered them in the agent portal. "By link" means they signed up themselves with the agent's link. Tap an agent to see their people.
            </p>

            {busy && perAgent.length === 0 && <Empty>Loading...</Empty>}
            {!busy && perAgent.length === 0 && <Empty>No agents yet.</Empty>}
            <PagedList size={pageSize} items={perAgent} resetKey={`${kind}:${from}`} className="flex flex-col gap-2.5">
                {a => (
                    <button key={a.id} type="button" onClick={() => go({ ra: a.id })} className="press text-left rounded-[20px] bg-white dark:bg-night-2 px-4 py-3 border-0 cursor-pointer text-ink dark:text-white">
                        <div className="flex items-center gap-3">
                            <Avatar name={a.name} state={a.total > 0 ? 'active' : 'quiet'} />
                            <div className="min-w-0 flex-1">
                                <p className="m-0 text-[17px] font-extrabold truncate">{a.name}</p>
                                <p className="m-0 mt-0.5 text-[14px] leading-snug text-[#6B6680] dark:text-slate-400">
                                    {a.total === 0 ? 'No sign-ups' : `By agent ${a.portal} · By link ${a.link}${a.waiting ? ` · ${a.waiting} waiting` : ''}`}
                                </p>
                            </div>
                            <div className="shrink-0 text-right">
                                <p className="m-0 text-[26px] leading-none font-extrabold tabular-nums">{a.total}</p>
                                <p className="m-0 mt-1 text-[10px] font-bold uppercase tracking-wide text-[#6B6680] dark:text-slate-400">People</p>
                            </div>
                        </div>
                    </button>
                )}
            </PagedList>
        </div>
    );
};

type Filter = 'all' | 'portal' | 'link';

/** The people one agent registered in the period, as clean rows with call and message buttons. */
const AgentPeople: React.FC<{ staffId: string; name: string; from: string; to: string; label: string; onBack: () => void }> = ({ staffId, name, from, to, label, onBack }) => {
    const pageSize = useDeskPageSize();
    const [people, setPeople] = useState<AgentPerson[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>('all');

    useEffect(() => {
        let alive = true;
        (async () => {
            setLoading(true);
            const r = await loadAgentPeople(staffId, from);
            if (!alive) return;
            if (r.ok) { setPeople(r.data || []); setError(null); } else setError(r.error || 'Could not load the people.');
            setLoading(false);
        })();
        return () => { alive = false; };
    }, [staffId, from]);

    const mine = useMemo(() => people.filter(p => { const d = kampalaDay(p.joined); return d >= from && d <= to; }), [people, from, to]);
    const portal = mine.filter(p => p.source === 'Registered by agent').length;
    const link = mine.length - portal;
    const shown = mine.filter(p => filter === 'all' || (filter === 'portal' ? p.source === 'Registered by agent' : p.source === 'Joined via link'));

    const chips: { id: Filter; label: string; n: number }[] = [
        { id: 'all', label: 'All', n: mine.length }, { id: 'portal', label: 'By agent', n: portal }, { id: 'link', label: 'By link', n: link },
    ];
    const stageTone = (s: string) => /Completed|Studying|Joined live|In course/.test(s) ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
        : /Waiting/.test(s) ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' : 'bg-stone-100 text-stone-700 dark:bg-slate-800 dark:text-slate-300';
    const iconBtn = 'press w-12 h-12 rounded-[16px] inline-flex items-center justify-center no-underline';

    return (
        <div className="flex flex-col gap-3">
            <BackBar title={name} onBack={onBack} />
            <p className="m-0 -mt-1 text-[15px] font-semibold text-[#6B6680] dark:text-slate-400">{label}</p>
            {error && <ErrorBox>{error}</ErrorBox>}
            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Filter">
                {chips.map(c => (
                    <button key={c.id} type="button" role="tab" aria-selected={filter === c.id} onClick={() => setFilter(c.id)}
                        className={`press rounded-[16px] py-2 border-0 cursor-pointer text-center ${filter === c.id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>
                        <span className="block text-[22px] leading-none font-extrabold tabular-nums">{loading ? '...' : c.n}</span>
                        <span className="block mt-0.5 text-[12px] font-bold">{c.label}</span>
                    </button>
                ))}
            </div>
            {loading && people.length === 0 && <Empty>Loading...</Empty>}
            {!loading && shown.length === 0 && <Empty>Nobody in this list for this period.</Empty>}
            <PagedList size={pageSize} items={shown} resetKey={`${filter}:${from}:${to}`} className="flex flex-col gap-2.5">
                {p => (
                    <div key={`${p.phone}${p.email}${p.joined}`} className="rounded-[20px] bg-white dark:bg-night-2 p-3.5 flex items-center gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="m-0 text-[17px] font-extrabold truncate">{p.name || 'No name'}</p>
                            <p className="m-0 mt-0.5 text-[14px] text-[#6B6680] dark:text-slate-400 truncate">{p.phone || p.email || 'No phone saved'}{p.location ? ` · ${p.location}` : ''}</p>
                            <div className="mt-1.5 flex flex-wrap gap-1.5">
                                <span className={`text-[12px] font-bold px-2.5 py-0.5 rounded-full ${stageTone(p.stage)}`}>{p.stage}</span>
                                <span className="text-[12px] font-bold px-2.5 py-0.5 rounded-full bg-brand-soft text-brand dark:bg-night-3 dark:text-violet-300">{p.source === 'Joined via link' ? 'Via link' : 'By agent'}</span>
                            </div>
                        </div>
                        {phoneDigits(p.phone) ? (
                            <div className="shrink-0 flex gap-2">
                                <a href={callUrl(p.phone)} aria-label={`Call ${p.name}`} className={`${iconBtn} bg-brand text-white`}><Phone size={22} /></a>
                                <a href={whatsappUrl(p.phone, startStudyingMessage(p.name))} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${p.name}`} className={`${iconBtn} bg-[#25D366] text-white`}><MessageCircle size={22} /></a>
                            </div>
                        ) : null}
                    </div>
                )}
            </PagedList>
        </div>
    );
};

export default MarketingReports;
