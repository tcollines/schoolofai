import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, FileSpreadsheet, FileText, Loader2, RefreshCw } from 'lucide-react';
import { addDay, addMonth, todayDay } from '../../../../lib/marketingAgents';
import { supabaseClient } from '../../../../lib/supabaseClient';
import { KINDS, periodOf, type Kind } from '../marketing/MarketingReports';
import { Card, ErrorBox } from '../marketing/agentUi';
import { saveBlob } from '../../../../lib/pdfDownload';
import { buildGrowthPdf, buildGrowthXlsx, exportFileName, type Channel, type GrowthPerson, type Report, type Split, type Stage, type Stages } from '../../../../lib/growthExport';

const ZERO: Split = { own: 0, link: 0, agent: 0, total: 0 };
const n = (v: number | undefined) => (v ?? 0).toLocaleString('en-GB');
const get = (s: Stages | undefined, k: Stage): Split => s?.[k] ?? ZERO;

const STAGES: { id: Stage; label: string; short: string; hint: string }[] = [
    { id: 'registered', label: 'Registered', short: 'Registered', hint: 'Left their details online, or were registered by an agent.' },
    { id: 'account', label: 'Opened an account', short: 'Accounts', hint: 'Created an account on the system.' },
    { id: 'started', label: 'Started studying', short: 'Started', hint: 'Opened their first lesson of a course.' },
    { id: 'completed', label: 'Completed', short: 'Completed', hint: 'Finished every lesson and quiz of a course.' },
    { id: 'graduated', label: 'Graduated', short: 'Graduated', hint: 'Passed the final assessment and got the certificate.' },
];
const CHANNELS: { id: Channel; label: string; long: string; bar: string; dot: string; text: string }[] = [
    { id: 'own', label: 'On their own', long: 'Came on their own', bar: 'bg-brand', dot: 'bg-brand', text: 'text-brand dark:text-violet-300' },
    { id: 'link', label: 'Agent link', long: 'Signed up through an agent\'s link', bar: 'bg-emerald-500', dot: 'bg-emerald-500', text: 'text-emerald-700 dark:text-emerald-400' },
    { id: 'agent', label: 'By an agent', long: 'Registered by an agent', bar: 'bg-amber-400', dot: 'bg-amber-400', text: 'text-amber-700 dark:text-amber-400' },
];
const MUTED = 'text-[#6B6680] dark:text-slate-400';
/** Course names as people say them: "Ai" -> "AI", and the sign-up with no course chosen gets a plain name. */
const courseTitle = (slug: string, t: string) => (slug === 'general-sign-up' ? 'General sign-up (no course chosen)' : t.replace(/\bAi\b/g, 'AI').replace(/\bWith\b/g, 'with').replace(/\bAnd\b/g, 'and'));
const pct = (a: number, b: number) => (b > 0 ? `${Math.round((a / b) * 100)}%` : '–');

const Delta: React.FC<{ now: number; before: number }> = ({ now, before }) => {
    if (!before && !now) return <span className={`text-[11px] ${MUTED}`}>no change</span>;
    if (!before) return <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">new</span>;
    const p = Math.round(((now - before) / before) * 100);
    const up = p >= 0;
    return <span className={`text-[11px] font-bold ${up ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{up ? '▲' : '▼'} {Math.abs(p)}% vs before</span>;
};

/** One bar split by how people came. */
const SplitBar: React.FC<{ s: Split; height?: string }> = ({ s, height = 'h-2.5' }) => {
    const total = Math.max(1, s.own + s.link + s.agent);
    return (
        <div className={`flex ${height} w-full overflow-hidden rounded-full bg-stone-100 dark:bg-slate-800`} role="img"
            aria-label={`${s.own} on their own, ${s.link} through an agent link, ${s.agent} registered by an agent`}>
            {CHANNELS.map(c => s[c.id] > 0 && <div key={c.id} className={c.bar} style={{ width: `${(s[c.id] / total) * 100}%` }} />)}
        </div>
    );
};

const Legend: React.FC = () => (
    <div className="flex flex-wrap gap-x-4 gap-y-1">
        {CHANNELS.map(c => <span key={c.id} className="inline-flex items-center gap-1.5 text-[12px] font-semibold"><span className={`w-2.5 h-2.5 rounded-full ${c.dot}`} />{c.long}</span>)}
    </div>
);

const Title: React.FC<{ children: React.ReactNode; hint?: string }> = ({ children, hint }) => (
    <div className="mt-4"><h3 className="m-0 text-[18px] font-extrabold">{children}</h3>{hint && <p className={`m-0 mt-0.5 text-[13px] ${MUTED}`}>{hint}</p>}</div>
);

const csvCell = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;

/**
 * Growth report for the COO, CEO and Marketing desk. The whole journey in one place, Daily / Weekly (Monday to Sunday) / Monthly:
 * registered -> opened an account -> started studying -> completed -> graduated, each split by how the person came
 * (on their own, through an agent's link, or registered by an agent), for the whole school and for every course.
 * State lives in the address: rp (daily/weekly/monthly) and rd (the day).
 */
const GrowthReport: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const kind: Kind = (['day', 'week', 'month'] as string[]).includes(params.get('rp') || '') ? (params.get('rp') as Kind) : 'week';
    const today = todayDay();
    const rd = params.get('rd') || '';
    const anchor = /^\d{4}-\d{2}-\d{2}$/.test(rd) && rd <= today ? rd : today;
    const { from, to, label } = periodOf(kind, anchor);
    const isCurrent = to >= today;
    const [r, setR] = useState<Report | null>(null);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [series, setSeries] = useState<Stage>('registered');
    const [open, setOpen] = useState<string | null>(null);
    const [menu, setMenu] = useState(false);
    const [exporting, setExporting] = useState<null | 'xlsx' | 'pdf'>(null);
    const [exportError, setExportError] = useState<string | null>(null);

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'growth');
        Object.entries(patch).forEach(([k, v]) => { if (v === null) next.delete(k); else next.set(k, v); });
        setParams(next);
        window.scrollTo({ top: 0 });
    };
    const shift = (d: number) => { const a = kind === 'day' ? addDay(anchor, d) : kind === 'week' ? addDay(anchor, 7 * d) : addMonth(anchor, d); go({ rd: a >= today ? null : a }); };

    const load = useCallback(async () => {
        setBusy(true);
        const { data, error: e } = await supabaseClient.rpc('admin_growth_report', { p_from: from, p_to: to });
        if (e) { setError(e.message); setR(null); } else { setError(null); setR(data as Report); }
        setBusy(false);
    }, [from, to]);
    useEffect(() => { void load(); }, [load]);

    const t = r?.totals; const prev = r?.previous; const all = r?.all_time;
    const daily = r?.daily || [];
    const maxDay = Math.max(1, ...daily.map(d => d[series]));
    const iconBtn = 'press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer';

    /** Excel or PDF with the summary and every person behind it: contact details, who registered them, how and when. */
    const exportFile = async (fmt: 'xlsx' | 'pdf') => {
        if (!r || exporting) return;
        setMenu(false); setExportError(null); setExporting(fmt);
        try {
            const { data, error: e } = await supabaseClient.rpc('admin_growth_people', { p_from: from, p_to: to });
            if (e) throw new Error(/admin_growth_people|schema cache|does not exist/i.test(e.message) ? 'The people list is not set up on the database yet. Ask the engineer to apply the latest database update.' : e.message);
            const input = { report: r, people: (data || []) as GrowthPerson[], label, kindLabel: KINDS.find(k => k.id === kind)?.label || 'Weekly' };
            const blob = fmt === 'xlsx' ? await buildGrowthXlsx(input) : await buildGrowthPdf(input);
            saveBlob(blob, exportFileName(input, fmt));
        } catch (err) {
            setExportError(err instanceof Error ? err.message : 'Could not create the file. Please try again.');
        }
        setExporting(null);
    };

    const downloadCsv = () => {
        if (!r) return;
        const rows: (string | number)[][] = [['Growth report', label], [], ['Stage', 'Came on their own', 'Through an agent link', 'Registered by an agent', 'Total']];
        STAGES.forEach(s => { const v = get(r.totals, s.id); rows.push([s.label, v.own, v.link, v.agent, v.total]); });
        rows.push([], ['Course', 'Stage', 'Came on their own', 'Through an agent link', 'Registered by an agent', 'Total']);
        r.by_course.forEach(c => (['registered', 'started', 'completed', 'graduated'] as const).forEach(k => rows.push([courseTitle(c.slug, c.title), STAGES.find(s => s.id === k)!.label, c[k].own, c[k].link, c[k].agent, c[k].total])));
        rows.push([], ['Agent', 'Registered by them', 'Through their link', 'Registered, total', 'Opened an account', 'Started studying', 'Completed', 'Graduated']);
        r.agents.forEach(a => rows.push([a.name, a.registered_by_agent, a.registered_by_link, a.registered, a.account, a.started, a.completed, a.graduated]));
        const blob = new Blob([`﻿${rows.map(x => x.map(csvCell).join(',')).join('\n')}`], { type: 'text/csv;charset=utf-8' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob); a.download = `growth-report-${from}${to !== from ? `-to-${to}` : ''}.csv`;
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    };

    const funnel = useMemo(() => STAGES.map(s => ({ ...s, v: get(t, s.id), p: get(prev, s.id), a: get(all, s.id) })), [t, prev, all]);
    const hasData = funnel.some(f => f.v.total > 0);

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                    <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em]">Growth report</h2>
                    <p className={`m-0 text-[13px] ${MUTED}`}>From registering to graduating, and how each person came.</p>
                </div>
                <div className="relative">
                    <button type="button" onClick={() => setMenu(m => !m)} disabled={!r || !!exporting} aria-haspopup="menu" aria-expanded={menu}
                        className="press h-12 px-4 rounded-[16px] bg-brand text-white inline-flex items-center gap-2 border-0 cursor-pointer text-[15px] font-extrabold disabled:opacity-40">
                        {exporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                        <span className="hidden sm:inline">{exporting ? 'Preparing...' : 'Download'}</span>
                    </button>
                    {menu && (
                        <>
                            <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="fixed inset-0 z-30 cursor-default bg-transparent border-0" />
                            <div role="menu" className="absolute right-0 top-14 z-40 w-[290px] rounded-[18px] bg-white dark:bg-night-2 shadow-xl border border-stone-100 dark:border-slate-700 p-2">
                                <button type="button" role="menuitem" onClick={() => void exportFile('xlsx')} className="press w-full text-left flex items-start gap-3 rounded-[14px] px-3 py-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-[#F6F4FB] dark:hover:bg-night-3">
                                    <FileSpreadsheet size={22} className="shrink-0 mt-0.5 text-emerald-600" />
                                    <span><span className="block text-[15px] font-extrabold">Excel</span><span className={`block text-[12px] leading-snug ${MUTED}`}>Summary, courses, agents and every person with phone, email, location and who registered them.</span></span>
                                </button>
                                <button type="button" role="menuitem" onClick={() => void exportFile('pdf')} className="press w-full text-left flex items-start gap-3 rounded-[14px] px-3 py-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-[#F6F4FB] dark:hover:bg-night-3">
                                    <FileText size={22} className="shrink-0 mt-0.5 text-red-500" />
                                    <span><span className="block text-[15px] font-extrabold">PDF</span><span className={`block text-[12px] leading-snug ${MUTED}`}>Branded report to share or print, with the people list.</span></span>
                                </button>
                                <button type="button" role="menuitem" onClick={() => { setMenu(false); downloadCsv(); }} className="press w-full text-left flex items-start gap-3 rounded-[14px] px-3 py-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-[#F6F4FB] dark:hover:bg-night-3">
                                    <Download size={22} className="shrink-0 mt-0.5 text-brand" />
                                    <span><span className="block text-[15px] font-extrabold">Summary only (CSV)</span><span className={`block text-[12px] leading-snug ${MUTED}`}>Just the numbers on this page.</span></span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
                <button type="button" onClick={() => void load()} aria-label="Refresh" className={iconBtn}>{busy ? <Loader2 size={20} className="animate-spin" /> : <RefreshCw size={20} />}</button>
            </div>

            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Report type">
                {KINDS.map(k => (
                    <button key={k.id} type="button" role="tab" aria-selected={kind === k.id} onClick={() => go({ rp: k.id, rd: null })}
                        className={`press min-h-[52px] rounded-[16px] border-0 cursor-pointer text-[16px] font-extrabold ${kind === k.id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>{k.label}</button>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <button type="button" onClick={() => shift(-1)} aria-label="Earlier" className={iconBtn}><ChevronLeft size={24} /></button>
                <p className="m-0 flex-1 min-w-0 text-center text-[17px] font-extrabold leading-tight">{label}</p>
                <button type="button" onClick={() => shift(1)} disabled={isCurrent} aria-label="Later" className={`${iconBtn} disabled:opacity-30`}><ChevronRight size={24} /></button>
            </div>

            {exportError && <ErrorBox>{exportError}</ErrorBox>}
            {error && <ErrorBox>{/admin_growth_report|schema cache|does not exist/i.test(error) ? 'The growth report is not set up on the database yet. Ask the engineer to apply the latest database update.' : error}</ErrorBox>}

            {/* The journey */}
            <Card>
                <div className="flex items-center justify-between gap-3 flex-wrap">
                    <p className="m-0 text-[15px] font-extrabold">The journey in this period</p>
                    <Legend />
                </div>
                <ol className="m-0 mt-3 p-0 list-none grid gap-3 sm:grid-cols-5 grid-cols-1">
                    {funnel.map((f, i) => (
                        <li key={f.id} className="rounded-[18px] bg-[#F6F4FB] dark:bg-night-3 p-3 min-w-0">
                            <div className="flex items-baseline justify-between gap-2">
                                <span className="text-[12px] font-extrabold uppercase tracking-[0.06em] text-brand dark:text-violet-300">{i + 1}</span>
                                {i > 0 && f.id !== 'account' && <span className={`text-[11px] font-semibold ${MUTED}`} title="Share of the stage before, in this period">{pct(f.v.total, funnel[i - 1].v.total)} of {funnel[i - 1].short.toLowerCase()}</span>}
                            </div>
                            <span className="block mt-1 text-[30px] leading-none font-extrabold tabular-nums">{busy || !r ? '...' : n(f.v.total)}</span>
                            <span className="block mt-1 text-[13px] font-bold">{f.label}</span>
                            {!busy && r && <div className="mt-0.5"><Delta now={f.v.total} before={f.p.total} /></div>}
                            <div className="mt-2.5"><SplitBar s={f.v} /></div>
                            <div className="mt-2 grid gap-0.5 text-[12px]">
                                {CHANNELS.map(c => (
                                    <div key={c.id} className="flex justify-between gap-2"><span className="inline-flex items-center gap-1.5 min-w-0"><span className={`w-2 h-2 rounded-full shrink-0 ${c.dot}`} /><span className={`truncate ${MUTED}`}>{c.label}</span></span><b className="tabular-nums">{busy || !r ? '...' : n(f.v[c.id])}</b></div>
                                ))}
                            </div>
                        </li>
                    ))}
                </ol>
                {!busy && r && !hasData && <p className={`m-0 mt-3 text-[14px] ${MUTED}`}>Nothing happened in this period yet.</p>}
                <p className={`m-0 mt-3 text-[12px] ${MUTED}`}>Each person is counted once per stage, in the period it happened. A person keeps the same channel for ever. Someone can open an account without registering first, so for people who came on their own the accounts can be more than the registrations.</p>
            </Card>

            {/* How people came */}
            <Title hint="Where each group of people stands, from registering to graduating.">How people came</Title>
            <div className="grid gap-3 md:grid-cols-3">
                {CHANNELS.map(c => (
                    <Card key={c.id}>
                        <div className="flex items-center gap-2"><span className={`w-3 h-3 rounded-full ${c.dot}`} /><p className="m-0 text-[15px] font-extrabold">{c.long}</p></div>
                        <p className={`m-0 mt-1 text-[28px] leading-none font-extrabold tabular-nums ${c.text}`}>{busy || !r ? '...' : n(get(t, 'registered')[c.id])}<span className={`ml-2 text-[13px] font-semibold ${MUTED}`}>registered</span></p>
                        <ul className="m-0 mt-3 p-0 list-none grid gap-2">
                            {STAGES.map(s => {
                                const v = get(t, s.id)[c.id];
                                const top = Math.max(1, get(t, 'registered')[c.id], v);
                                return (
                                    <li key={s.id}>
                                        <div className="flex justify-between gap-2 text-[14px]"><span className="font-semibold">{s.label}</span><b className="tabular-nums">{busy || !r ? '...' : n(v)}</b></div>
                                        <div className="h-1.5 rounded-full bg-stone-100 dark:bg-slate-800 mt-1"><div className={`h-1.5 rounded-full ${c.bar}`} style={{ width: `${v ? Math.max(4, (v / top) * 100) : 0}%` }} /></div>
                                    </li>
                                );
                            })}
                        </ul>
                    </Card>
                ))}
            </div>

            {/* Courses */}
            <Title hint="Every course, one row each. New courses appear here automatically.">By course</Title>
            {r && r.by_course.length === 0 && <Card><p className="m-0 text-[14px]">No course activity in this period.</p></Card>}
            <div className="grid gap-3 lg:grid-cols-2">
                {r?.by_course.map(c => {
                    const isOpen = open === c.slug;
                    return (
                        <Card key={c.slug}>
                            <button type="button" onClick={() => setOpen(isOpen ? null : c.slug)} aria-expanded={isOpen} className="w-full text-left bg-transparent border-0 p-0 cursor-pointer text-inherit">
                                <div className="flex items-start justify-between gap-3">
                                    <p className="m-0 text-[17px] font-extrabold min-w-0">{courseTitle(c.slug, c.title)}</p>
                                    <span className={`shrink-0 text-[12px] font-bold ${MUTED}`}>{isOpen ? 'Hide split' : 'Show split'}</span>
                                </div>
                                <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                                    {(['registered', 'started', 'completed', 'graduated'] as const).map(k => (
                                        <div key={k}><span className="block text-[22px] leading-none font-extrabold tabular-nums">{n(c[k].total)}</span><span className={`block mt-1 text-[11px] font-semibold ${MUTED}`}>{STAGES.find(s => s.id === k)!.short}</span></div>
                                    ))}
                                </div>
                            </button>
                            {isOpen && (
                                <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 grid gap-3">
                                    {(['registered', 'started', 'completed', 'graduated'] as const).map(k => (
                                        <div key={k}>
                                            <div className="flex justify-between text-[13px] font-bold mb-1"><span>{STAGES.find(s => s.id === k)!.label}</span><span className="tabular-nums">{n(c[k].total)}</span></div>
                                            <SplitBar s={c[k]} height="h-2" />
                                            <p className={`m-0 mt-1 text-[12px] ${MUTED}`}>{CHANNELS.map(ch => `${ch.label}: ${n(c[k][ch.id])}`).join('  ·  ')}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </Card>
                    );
                })}
            </div>

            {/* Agents */}
            <Title hint="Agents whose people registered or moved on in this period. Registered by them, plus those who signed up through their link.">Agents</Title>
            {r && r.agents.length === 0 && <Card><p className="m-0 text-[14px]">No agent activity in this period.</p></Card>}
            {r && r.agents.length > 0 && (
                <Card className="!p-0 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-[14px] border-collapse">
                            <thead>
                                <tr className={`text-left text-[12px] font-bold ${MUTED}`}>
                                    <th className="px-4 py-3 font-bold">Agent</th>
                                    <th className="px-2 py-3 font-bold text-right">By them</th>
                                    <th className="px-2 py-3 font-bold text-right">By link</th>
                                    <th className="px-2 py-3 font-bold text-right">Accounts</th>
                                    <th className="px-2 py-3 font-bold text-right">Started</th>
                                    <th className="px-2 py-3 font-bold text-right">Completed</th>
                                    <th className="px-4 py-3 font-bold text-right">Graduated</th>
                                </tr>
                            </thead>
                            <tbody>
                                {r.agents.map(a => (
                                    <tr key={a.staff_id} className="border-t border-stone-100 dark:border-slate-800">
                                        <td className="px-4 py-2.5 font-bold min-w-[140px]">{a.name}</td>
                                        <td className="px-2 py-2.5 text-right tabular-nums">{n(a.registered_by_agent)}</td>
                                        <td className="px-2 py-2.5 text-right tabular-nums">{n(a.registered_by_link)}</td>
                                        <td className="px-2 py-2.5 text-right tabular-nums">{n(a.account)}</td>
                                        <td className="px-2 py-2.5 text-right tabular-nums">{n(a.started)}</td>
                                        <td className="px-2 py-2.5 text-right tabular-nums">{n(a.completed)}</td>
                                        <td className="px-4 py-2.5 text-right tabular-nums font-extrabold">{n(a.graduated)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            )}

            {/* Day by day */}
            {kind !== 'day' && daily.length > 1 && (
                <>
                    <Title>Day by day</Title>
                    <Card>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {STAGES.map(s => <button key={s.id} type="button" onClick={() => setSeries(s.id)} className={`press px-3 h-9 rounded-full border-0 cursor-pointer text-[13px] font-bold ${series === s.id ? 'bg-brand text-white' : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{s.short}</button>)}
                        </div>
                        <div className="flex items-end gap-[3px] h-[130px]" role="img" aria-label={`${STAGES.find(s => s.id === series)?.label} for each day`}>
                            {daily.map(d => (
                                <div key={d.day} className="flex-1 min-w-0 flex flex-col justify-end h-full" title={`${d.day}: ${d[series]}`}>
                                    <div className="w-full rounded-t bg-brand" style={{ height: `${Math.max(d[series] ? 4 : 1, (d[series] / maxDay) * 100)}%`, opacity: d[series] ? 1 : 0.25 }} />
                                </div>
                            ))}
                        </div>
                        <div className={`flex justify-between text-[11px] mt-1 ${MUTED}`}><span>{daily[0].day.slice(5)}</span><span>Highest day: {n(maxDay)}</span><span>{daily[daily.length - 1].day.slice(5)}</span></div>
                    </Card>
                </>
            )}

            {/* So far */}
            <Title hint="Everyone, since the beginning. The share shows how many of the people at the stage before reached this one.">So far, all time</Title>
            <Card>
                <ol className="m-0 p-0 list-none grid gap-3">
                    {funnel.map((f, i) => {
                        const top = Math.max(1, funnel[0].a.total, ...funnel.map(x => x.a.total));
                        return (
                            <li key={f.id}>
                                <div className="flex items-baseline justify-between gap-3">
                                    <span className="text-[14px] font-bold">{f.label}</span>
                                    <span className="text-[14px]"><b className="tabular-nums">{busy || !r ? '...' : n(f.a.total)}</b>{i > 0 && f.id !== 'account' && <span className={`ml-2 text-[12px] ${MUTED}`}>{pct(f.a.total, funnel[i - 1].a.total)} of {funnel[i - 1].short.toLowerCase()}</span>}</span>
                                </div>
                                <div className="mt-1.5" style={{ width: `${Math.max(6, (f.a.total / top) * 100)}%` }}><SplitBar s={f.a} height="h-3" /></div>
                            </li>
                        );
                    })}
                </ol>
                <p className={`m-0 mt-3 text-[12px] ${MUTED}`}>People who studied more than one course are counted once at each stage in this block.</p>
            </Card>

            <details className="rounded-[18px] bg-white dark:bg-night-2 px-4 py-3">
                <summary className="cursor-pointer text-[14px] font-extrabold">What each number means</summary>
                <ul className="m-0 mt-2 pl-5 grid gap-1.5 text-[14px]">
                    {STAGES.map(s => <li key={s.id}><b>{s.label}:</b> {s.hint}</li>)}
                    <li><b>Came on their own:</b> nobody brought them, they found the school themselves.</li>
                    <li><b>Through an agent's link:</b> they signed up themselves using an agent's personal link.</li>
                    <li><b>Registered by an agent:</b> an agent registered them in the field.</li>
                </ul>
                <p className={`m-0 mt-2 text-[12px] ${MUTED}`}>Days are Kampala days. Weeks run Monday to Sunday. The arrows compare with the same number of days just before.</p>
            </details>
        </div>
    );
};

export default GrowthReport;
