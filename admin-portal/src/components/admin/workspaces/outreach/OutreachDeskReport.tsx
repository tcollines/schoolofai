import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Download, FileSpreadsheet, FileText, Loader2, RefreshCw, Search, Send } from 'lucide-react';
import { addDay, addMonth, todayDay } from '../../../../lib/marketingAgents';
import { supabaseClient } from '../../../../lib/supabaseClient';
import { saveBlob } from '../../../../lib/pdfDownload';
import { KINDS, periodOf, type Kind } from '../marketing/MarketingReports';
import { Card, ErrorBox } from '../marketing/agentUi';
import { buildOutreachWorkbook, templateFileName, type Row } from '../../../../lib/outreachTemplate';
import { buildOutreachPdf, checkLines, dayText, type OutreachReportData } from '../../../../lib/outreachPdf';
import type { WorkspaceRole } from '../../../../lib/workspace';

const MUTED = 'text-[#6B6680] dark:text-slate-400';
type ListView = 'people' | 'lessons' | 'requests';
interface Rows { people: Row[]; lessons: Row[]; requests: Row[] }

const notSetUp = (m: string) => /op_report|schema cache|does not exist|could not find the function/i.test(m)
    ? 'The outreach report is not set up on the database yet. Ask the engineer to apply the latest database update.' : m;

/**
 * Outreach report for the CEO, COO and Marketing desks: the agents' Weekly Outreach Template, rolled up.
 * All agents (the comprehensive report) or one agent; Daily, Weekly (Monday to Sunday) or Monthly; Excel in the exact
 * template layout, or PDF. State lives in the address: op (day/week/month), od (the day), oa (one agent's id).
 */
const OutreachDeskReport: React.FC<{ role: WorkspaceRole }> = ({ role }) => {
    const [params, setParams] = useSearchParams();
    const kind: Kind = (['day', 'week', 'month'] as string[]).includes(params.get('op') || '') ? (params.get('op') as Kind) : 'week';
    const today = todayDay();
    const od = params.get('od') || '';
    const anchor = /^\d{4}-\d{2}-\d{2}$/.test(od) && od <= today ? od : today;
    const agentId = params.get('oa') || '';
    const { from, to, label } = periodOf(kind, anchor);
    const isCurrent = to >= today;
    const periodWord = kind === 'day' ? 'day' : kind;

    const [report, setReport] = useState<OutreachReportData | null>(null);
    const [rows, setRows] = useState<Rows | null>(null);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [list, setList] = useState<ListView>('people');
    const [q, setQ] = useState('');
    const [onlyPeriod, setOnlyPeriod] = useState(true);
    const [menu, setMenu] = useState(false);
    const [exporting, setExporting] = useState<null | 'xlsx' | 'pdf'>(null);
    const [exportError, setExportError] = useState<string | null>(null);
    const [marking, setMarking] = useState<string | null>(null);

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'outreach');
        Object.entries(patch).forEach(([k, v]) => { if (v === null || v === '') next.delete(k); else next.set(k, v); });
        setParams(next);
    };
    const shift = (d: number) => { const a = kind === 'day' ? addDay(anchor, d) : kind === 'week' ? addDay(anchor, 7 * d) : addMonth(anchor, d); go({ od: a >= today ? null : a }); };

    const load = useCallback(async () => {
        setBusy(true);
        const args = { p_from: from, p_to: to, p_staff: agentId || null };
        const [a, b] = await Promise.all([supabaseClient.rpc('op_report', args), supabaseClient.rpc('op_report_rows', args)]);
        const e = a.error || b.error;
        if (e) { setError(notSetUp(e.message)); setReport(null); setRows(null); }
        else { setError(null); setReport(a.data as OutreachReportData); setRows(b.data as Rows); }
        setBusy(false);
    }, [from, to, agentId]);
    useEffect(() => { void load(); }, [load]);

    const agentName = report?.agents.find(a => a.staff_id === agentId)?.name;
    const scope = agentId ? (agentName || 'One agent') : 'All agents';
    const kindLabel = KINDS.find(k => k.id === kind)?.label || 'Weekly';

    const exportFile = async (fmt: 'xlsx' | 'pdf') => {
        if (!report || !rows || exporting) return;
        setMenu(false); setExportError(null); setExporting(fmt);
        try {
            if (fmt === 'xlsx') {
                const blob = await buildOutreachWorkbook(rows, { from, to, withAgent: !agentId });
                saveBlob(blob, templateFileName(from, to, agentId ? (report.agents.find(a => a.staff_id === agentId)?.code || 'agent') : undefined));
            } else {
                const blob = await buildOutreachPdf({ report, rows, label, kindLabel, scope, periodWord });
                saveBlob(blob, templateFileName(from, to, agentId ? (report.agents.find(a => a.staff_id === agentId)?.code || 'agent') : 'all-agents').replace(/\.xlsx$/, '.pdf'));
            }
        } catch (err) {
            setExportError(err instanceof Error ? err.message : 'Could not create the file. Please try again.');
        }
        setExporting(null);
    };

    const markRequest = async (id: string, status: 'sent_to_tenant_ops' | 'closed' | 'new') => {
        setMarking(id);
        const { error: e } = await supabaseClient.rpc('op_set_request_status', { p_id: id, p_status: status, p_note: null });
        setMarking(null);
        if (e) { setExportError(e.message); return; }
        setRows(r => r ? { ...r, requests: r.requests.map(x => x.id === id ? { ...x, coo_status: status } : x) } : r);
    };

    const shown = useMemo(() => {
        if (!rows) return [] as Row[];
        const inPeriod = (d: unknown) => { const s = String(d ?? '').slice(0, 10); return s >= from && s <= to; };
        const src = list === 'people' ? rows.people.filter(p => !onlyPeriod || inPeriod(p.first_reached_on))
            : list === 'lessons' ? rows.lessons.filter(l => !onlyPeriod || inPeriod(l.date))
            : rows.requests.filter(r => !onlyPeriod || inPeriod(r.date));
        const s = q.trim().toLowerCase();
        const keys = list === 'people' ? ['name', 'learner_id', 'phone', 'district', 'village', 'agent'] : list === 'lessons' ? ['name', 'learner_id', 'course', 'lesson', 'agent'] : ['name', 'request_id', 'phone', 'type', 'area', 'agent'];
        return [...(s ? src.filter(r => keys.some(k => String(r[k] ?? '').toLowerCase().includes(s))) : src)].reverse();
    }, [rows, list, q, onlyPeriod, from, to]);
    const waitingRent = rows?.requests.filter(r => r.type === 'rent' && r.coo_status === 'new') ?? [];

    const iconBtn = 'press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer';
    const t = report?.totals;

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                    <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em]">Outreach report</h2>
                    <p className={`m-0 text-[13px] ${MUTED}`}>The agents' Weekly Outreach Template, for all agents or one.</p>
                </div>
                <div className="relative">
                    <button type="button" onClick={() => setMenu(m => !m)} disabled={!report || !!exporting} aria-haspopup="menu" aria-expanded={menu}
                        className="press h-12 px-4 rounded-[16px] bg-brand text-white inline-flex items-center gap-2 border-0 cursor-pointer text-[15px] font-extrabold disabled:opacity-40">
                        {exporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                        <span className="hidden sm:inline">{exporting ? 'Preparing...' : 'Download'}</span>
                    </button>
                    {menu && (
                        <>
                            <button type="button" aria-label="Close menu" onClick={() => setMenu(false)} className="fixed inset-0 z-30 cursor-default bg-transparent border-0" />
                            <div role="menu" className="absolute right-0 top-14 z-40 w-[300px] rounded-[18px] bg-white dark:bg-night-2 shadow-xl border border-stone-100 dark:border-slate-700 p-2">
                                <button type="button" role="menuitem" onClick={() => void exportFile('xlsx')} className="press w-full text-left flex items-start gap-3 rounded-[14px] px-3 py-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-[#F6F4FB] dark:hover:bg-night-3">
                                    <FileSpreadsheet size={22} className="shrink-0 mt-0.5 text-emerald-600" />
                                    <span><span className="block text-[15px] font-extrabold">Excel (the template)</span><span className={`block text-[12px] leading-snug ${MUTED}`}>The Weekly Outreach Template, filled: How to fill, People, Week check, Lessons, Requests, Lists.</span></span>
                                </button>
                                <button type="button" role="menuitem" onClick={() => void exportFile('pdf')} className="press w-full text-left flex items-start gap-3 rounded-[14px] px-3 py-3 bg-transparent border-0 cursor-pointer text-inherit hover:bg-[#F6F4FB] dark:hover:bg-night-3">
                                    <FileText size={22} className="shrink-0 mt-0.5 text-red-500" />
                                    <span><span className="block text-[15px] font-extrabold">PDF</span><span className={`block text-[12px] leading-snug ${MUTED}`}>Week check, by agent, and the People, Lessons and Requests lists, to share or print.</span></span>
                                </button>
                            </div>
                        </>
                    )}
                </div>
                <button type="button" onClick={() => void load()} aria-label="Refresh" className={iconBtn}>{busy ? <Loader2 size={20} className="animate-spin" /> : <RefreshCw size={20} />}</button>
            </div>

            <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Report type">
                {KINDS.map(k => (
                    <button key={k.id} type="button" role="tab" aria-selected={kind === k.id} onClick={() => go({ op: k.id, od: null })}
                        className={`press min-h-[52px] rounded-[16px] border-0 cursor-pointer text-[16px] font-extrabold ${kind === k.id ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>{k.id === 'day' ? 'End of day' : k.id === 'week' ? 'End of week' : 'Monthly'}</button>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <button type="button" onClick={() => shift(-1)} aria-label="Earlier" className={iconBtn}><ChevronLeft size={24} /></button>
                <p className="m-0 flex-1 min-w-0 text-center text-[17px] font-extrabold leading-tight">{label}</p>
                <button type="button" onClick={() => shift(1)} disabled={isCurrent} aria-label="Later" className={`${iconBtn} disabled:opacity-30`}><ChevronRight size={24} /></button>
            </div>
            <label className="flex items-center gap-3">
                <span className="text-[14px] font-bold shrink-0">Agent</span>
                <select value={agentId} onChange={e => go({ oa: e.target.value || null })} className="flex-1 min-w-0 h-12 rounded-[16px] bg-white dark:bg-night-2 px-4 text-[15px] font-semibold border-0">
                    <option value="">All agents (comprehensive report)</option>
                    {report?.agents.map(a => <option key={a.staff_id} value={a.staff_id}>{a.name} ({a.code}){a.active ? '' : ' - switched off'}</option>)}
                    {agentId && !report?.agents.some(a => a.staff_id === agentId) && <option value={agentId}>One agent</option>}
                </select>
            </label>

            {exportError && <ErrorBox>{exportError}</ErrorBox>}
            {error && <ErrorBox>{error}</ErrorBox>}

            {t && (
                <Card>
                    <p className="m-0 text-[15px] font-extrabold">Week check <span className={`font-semibold ${MUTED}`}>· {scope}</span></p>
                    <dl className="m-0 mt-2 grid sm:grid-cols-2 gap-x-8">
                        {checkLines(t, periodWord).map(([k, v]) => (
                            <div key={k} className="flex items-center justify-between gap-4 py-2 border-0 border-b border-solid border-[#F0ECF8] dark:border-night-3">
                                <dt className="text-[15px]">{k}</dt><dd className="m-0 text-[18px] font-extrabold tabular-nums">{v}</dd>
                            </div>
                        ))}
                    </dl>
                    <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {([['Opened an account', t.account_opened], ['Enrolled', t.enrolled], ['Completed', t.completed], ['Need follow-up', t.follow_up],
                            ['Using AI for work', t.using_ai], ['Got a job / gig', t.got_job], [`Days taught this ${periodWord}`, t.days_taught], ['Under 18', t.under_18]] as [string, number][]).map(([k, v]) => (
                            <div key={k} className="rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 p-3">
                                <span className="block text-[20px] font-extrabold tabular-nums leading-none">{v.toLocaleString()}</span>
                                <span className={`block text-[12px] font-semibold mt-1 ${MUTED}`}>{k}</span>
                            </div>
                        ))}
                    </div>
                    <p className={`m-0 mt-3 text-[12px] ${MUTED}`}>Growth = new this {periodWord} ÷ people before this {periodWord}. Lists count everything up to the end of the {periodWord}. A person listed by two agents counts once, for whoever reached them first.</p>
                </Card>
            )}

            {role === 'coo' && waitingRent.length > 0 && (
                <Card>
                    <p className="m-0 text-[15px] font-extrabold">Rent requests waiting for the COO ({waitingRent.length})</p>
                    <ul className="m-0 mt-2 p-0 list-none divide-y divide-[#F0ECF8] dark:divide-night-3">
                        {waitingRent.map(r => (
                            <li key={r.id} className="py-3 flex items-center gap-3 flex-wrap">
                                <span className="flex-1 min-w-[200px]">
                                    <span className="block text-[15px] font-bold">{r.name} · {r.phone}</span>
                                    <span className={`block text-[12px] ${MUTED}`}>{[r.area, r.district].filter(Boolean).join(', ')}{r.rent_amount ? ` · UGX ${Number(r.rent_amount).toLocaleString()} a month` : ''} · {dayText(r.date)} · by {r.agent}{r.note ? ` · ${r.note}` : ''}</span>
                                </span>
                                <button type="button" disabled={marking === r.id} onClick={() => void markRequest(r.id, 'sent_to_tenant_ops')} className="press h-11 px-4 rounded-[14px] bg-brand text-white text-[14px] font-bold border-0 cursor-pointer inline-flex items-center gap-2 disabled:opacity-50">
                                    {marking === r.id ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Send to Tenant Ops
                                </button>
                            </li>
                        ))}
                    </ul>
                </Card>
            )}

            {report && !agentId && report.by_agent.length > 0 && (
                <Card className="overflow-x-auto">
                    <p className="m-0 text-[15px] font-extrabold">By agent</p>
                    <table className="w-full mt-2 text-[14px] border-collapse min-w-[720px]">
                        <thead>
                            <tr className={`text-left text-[12px] ${MUTED}`}>
                                {['Agent', 'On the list', `New this ${periodWord}`, 'Growth', 'No phone', 'Agreed to contact', `Lessons`, 'Certificates', 'Rent', 'Job', 'Partner'].map((h, i) => <th key={h} className={`py-2 pr-3 font-bold ${i ? 'text-right' : ''}`}>{h}</th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {report.by_agent.map(a => (
                                <tr key={a.staff_id} className="border-0 border-t border-solid border-[#F0ECF8] dark:border-night-3">
                                    <td className="py-2 pr-3"><button type="button" onClick={() => go({ oa: a.staff_id })} className="bg-transparent border-0 p-0 cursor-pointer text-brand dark:text-violet-300 font-bold text-left">{a.name}</button><span className={`block text-[11px] ${MUTED}`}>{a.code}{a.listed !== a.people ? ` · ${a.listed - a.people} also listed by another agent` : ''}</span></td>
                                    {[a.people, a.new, `${(Number(a.growth) * 100).toFixed(1)}%`, a.no_phone, a.consent_yes, a.lessons, a.certificates, a.rent, a.job, a.partnership].map((v, i) => <td key={i} className="py-2 pr-3 text-right tabular-nums font-semibold">{typeof v === 'number' ? v.toLocaleString() : v}</td>)}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </Card>
            )}

            {rows && (
                <Card>
                    <div className="flex flex-wrap items-center gap-2">
                        {(['people', 'lessons', 'requests'] as ListView[]).map(v => (
                            <button key={v} type="button" onClick={() => setList(v)} aria-pressed={list === v}
                                className={`press min-h-[44px] px-4 rounded-full border-0 cursor-pointer text-[14px] font-bold capitalize ${list === v ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-[#F6F4FB] dark:bg-night-3 text-inherit'}`}>{v}</button>
                        ))}
                        <label className="ml-auto inline-flex items-center gap-2 text-[13px] font-semibold cursor-pointer">
                            <input type="checkbox" checked={onlyPeriod} onChange={e => setOnlyPeriod(e.target.checked)} className="w-4 h-4 accent-[#5B2BC4]" />
                            Only this {periodWord}
                        </label>
                    </div>
                    <div className="relative mt-3">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search" aria-label="Search the list" className="w-full h-12 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 pl-10 pr-4 text-[15px] border-0" />
                    </div>
                    <p className={`m-0 mt-2 text-[12px] ${MUTED}`}>{shown.length.toLocaleString()} {list}</p>
                    <ul className="m-0 mt-1 p-0 list-none divide-y divide-[#F0ECF8] dark:divide-night-3 max-h-[560px] overflow-y-auto">
                        {shown.slice(0, 300).map(r => (
                            <li key={r.id} className="py-2.5">
                                {list === 'people' && (<>
                                    <span className="block text-[15px] font-bold">{r.name} <span className={`font-normal text-[13px] ${MUTED}`}>· {r.learner_id} · {r.phone || 'no phone'}</span></span>
                                    <span className={`block text-[12px] ${MUTED}`}>Reached {dayText(r.first_reached_on)} by {r.agent}{r.channel ? ` (${r.channel})` : ''}{[r.village, r.sub_county, r.district].filter(Boolean).length ? ` · ${[r.village, r.sub_county, r.district].filter(Boolean).join(', ')}` : ''}{r.occupation ? ` · ${r.occupation}` : ''} · contact {r.consent}{r.certificate_no ? ` · certificate ${r.certificate_no}` : ''}{r.follow_up === 'Yes' ? ' · needs follow-up' : ''}</span>
                                </>)}
                                {list === 'lessons' && (<>
                                    <span className="block text-[15px] font-bold">{r.name || r.learner_id} <span className={`font-normal text-[13px] ${MUTED}`}>· {r.course}</span></span>
                                    <span className={`block text-[12px] ${MUTED}`}>{dayText(r.date)}{r.lesson ? ` · ${r.lesson}` : ''}{r.mode ? ` · ${r.mode}` : ''}{r.quiz_score != null ? ` · quiz ${r.quiz_score}%` : ''} · {r.teacher || r.agent}</span>
                                </>)}
                                {list === 'requests' && (<>
                                    <span className="block text-[15px] font-bold"><span className="capitalize">{r.type}</span> · {r.name} <span className={`font-normal text-[13px] ${MUTED}`}>· {r.phone}</span></span>
                                    <span className={`block text-[12px] ${MUTED}`}>{r.request_id} · {dayText(r.date)} · by {r.agent}{r.rent_amount ? ` · UGX ${Number(r.rent_amount).toLocaleString()}` : ''}{r.area ? ` · ${r.area}` : ''}{r.coo_status === 'sent_to_tenant_ops' ? ' · sent to Tenant Ops' : r.coo_status === 'closed' ? ' · closed' : ''}{r.note ? ` · ${r.note}` : ''}</span>
                                </>)}
                            </li>
                        ))}
                        {shown.length === 0 && <li className={`py-6 text-center text-[14px] ${MUTED}`}>Nothing here for this {onlyPeriod ? periodWord : 'search'}.</li>}
                    </ul>
                    {shown.length > 300 && <p className={`m-0 mt-2 text-[12px] ${MUTED}`}>Showing the latest 300. Download the Excel for all of them.</p>}
                </Card>
            )}
        </div>
    );
};

export default OutreachDeskReport;
