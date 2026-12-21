import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, ChevronLeft, ChevronRight, Copy, Download, Loader2, Pencil, RefreshCw } from 'lucide-react';
import { addDay, addMonth, monthEnd, monthStart, todayDay, weekStart } from '../../../../lib/marketingAgents';
import { saveBlob } from '../../../../lib/pdfDownload';
import { Card, ErrorBox } from '../marketing/agentUi';
import {
    buildWeeklyWorkbook, loadWeeklyReport, num, reportText, saveHqStats, shortWeek, visibleLines, weekLabel, weeklyFileName,
    type HqInput, type WeeklyReport,
} from '../../../../lib/weeklyNumbers';

const MUTED = 'text-[#6B6680] dark:text-slate-400';
const iconBtn = 'press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer';

type Kind = 'day' | 'week' | 'month' | 'custom';
const KINDS: [Kind, string][] = [['day', 'Day'], ['week', 'Week'], ['month', 'Month'], ['custom', 'Pick dates']];
const isDay = (d: string | null) => !!d && /^\d{4}-\d{2}-\d{2}$/.test(d);

/**
 * Numbers report for the CEO, COO and Marketing desks: the lines of the COO's Monday report for a day, a week
 * (Monday to Sunday), a month or any dates (Kampala time), the period before beside each line, an entry form for the
 * weekly HQ numbers, an Excel download and a copy-as-text for WhatsApp.
 * State lives in the address: ?tab=weekly&wp=day|week|month|custom&wd=<a day in the period>&wf=&wt= (custom).
 */
const WeeklyNumbersReport: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const today = todayDay();
    const kind: Kind = (['day', 'week', 'month', 'custom'] as string[]).includes(params.get('wp') || '') ? (params.get('wp') as Kind) : 'week';
    const wd = params.get('wd');
    // A week opens on the last full week (the one the Monday report is about); a day on today; a month on this month
    const anchor = isDay(wd) && wd! <= today ? wd! : kind === 'week' ? addDay(weekStart(today), -7) : today;
    const cf = isDay(params.get('wf')) ? params.get('wf')! : addDay(today, -6);
    const ct = isDay(params.get('wt')) ? params.get('wt')! : today;
    const [from, to] = kind === 'day' ? [anchor, anchor]
        : kind === 'week' ? [weekStart(anchor), addDay(weekStart(anchor), 6)]
        : kind === 'month' ? [monthStart(anchor), monthEnd(anchor)]
        : [cf <= ct ? cf : ct, cf <= ct ? ct : cf];
    const isCurrent = to >= today;
    const isWeek = from === weekStart(from) && to === addDay(from, 6);
    const periodWord = kind === 'custom' ? 'period' : kind;

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'weekly');
        Object.entries(patch).forEach(([k, v]) => { if (v === null) next.delete(k); else next.set(k, v); });
        setParams(next);
        setEditing(false);
    };
    const shift = (d: number) => {
        const a = kind === 'day' ? addDay(anchor, d) : kind === 'week' ? addDay(anchor, 7 * d) : addMonth(anchor, d);
        go({ wd: a > today ? today : a });
    };

    const [report, setReport] = useState<WeeklyReport | null>(null);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [exporting, setExporting] = useState(false);
    const [notice, setNotice] = useState<string | null>(null);
    const [editing, setEditing] = useState(false);

    const load = useCallback(async () => {
        setBusy(true);
        const { data, error: e } = await loadWeeklyReport(from, to);
        setError(e || null);
        setReport(data || null);
        setBusy(false);
    }, [from, to]);
    useEffect(() => { void load(); }, [load]);

    const download = async () => {
        if (!report || exporting) return;
        setExporting(true); setNotice(null);
        try {
            saveBlob(await buildWeeklyWorkbook(report), weeklyFileName(report.this.from, report.this.to));
        } catch (e) {
            setNotice(e instanceof Error ? e.message : 'Could not create the Excel. Please try again.');
        }
        setExporting(false);
    };
    const copy = async () => {
        if (!report) return;
        try { await navigator.clipboard.writeText(reportText(report)); setNotice('Copied. Paste it into WhatsApp or an email.'); }
        catch { setNotice('Could not copy on this device. Use the Excel instead.'); }
    };

    const hqMissing = report && !report.this.hq;

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                    <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em]">Numbers report</h2>
                    <p className={`m-0 text-[13px] ${MUTED}`}>Registrations, studying, website, outreach and HQ, with the {periodWord} before beside each line.</p>
                </div>
                <button type="button" onClick={() => void download()} disabled={!report || exporting}
                    className="press h-12 px-4 rounded-[16px] bg-brand text-white inline-flex items-center gap-2 border-0 cursor-pointer text-[15px] font-extrabold disabled:opacity-40">
                    {exporting ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                    <span className="hidden sm:inline">{exporting ? 'Preparing...' : 'Excel'}</span>
                </button>
                <button type="button" onClick={() => void copy()} disabled={!report} aria-label="Copy as text" title="Copy as text" className={`${iconBtn} disabled:opacity-40`}><Copy size={20} /></button>
                <button type="button" onClick={() => void load()} aria-label="Refresh" className={iconBtn}>{busy ? <Loader2 size={20} className="animate-spin" /> : <RefreshCw size={20} />}</button>
            </div>

            <div className="grid grid-cols-4 gap-2" role="tablist" aria-label="Period">
                {KINDS.map(([k, label]) => (
                    <button key={k} type="button" role="tab" aria-selected={kind === k}
                        onClick={() => go(k === 'custom' ? { wp: k, wd: null, wf: from, wt: to } : { wp: k, wd: null, wf: null, wt: null })}
                        className={`press min-h-[48px] rounded-[16px] border-0 cursor-pointer text-[15px] font-extrabold ${kind === k ? 'bg-brand text-white' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>{label}</button>
                ))}
            </div>
            {kind === 'custom' ? (
                <div className="flex flex-wrap items-end gap-3">
                    <label className="flex flex-col gap-1 flex-1 min-w-[150px]">
                        <span className="text-[13px] font-bold">From</span>
                        <input type="date" value={from} max={today} onChange={e => isDay(e.target.value) && go({ wf: e.target.value, wt: to })} className="h-12 rounded-[14px] bg-white dark:bg-night-2 px-3 text-[15px] border-0" />
                    </label>
                    <label className="flex flex-col gap-1 flex-1 min-w-[150px]">
                        <span className="text-[13px] font-bold">To</span>
                        <input type="date" value={to} min={from} onChange={e => isDay(e.target.value) && go({ wf: from, wt: e.target.value })} className="h-12 rounded-[14px] bg-white dark:bg-night-2 px-3 text-[15px] border-0" />
                    </label>
                </div>
            ) : (
                <div className="flex items-center gap-2">
                    <button type="button" onClick={() => shift(-1)} aria-label={`Earlier ${periodWord}`} className={iconBtn}><ChevronLeft size={24} /></button>
                    <label className="flex-1 min-w-0 text-center">
                        <span className="block text-[17px] font-extrabold leading-tight">{weekLabel(from, to)}{isCurrent ? ` (this ${periodWord}, so far)` : ''}</span>
                        <input type="date" value={anchor} max={today} aria-label={`Pick a ${periodWord}`} onChange={e => isDay(e.target.value) && go({ wd: e.target.value })}
                            className={`mt-1 h-9 rounded-[12px] bg-white dark:bg-night-2 px-3 text-[13px] border-0 ${MUTED}`} />
                    </label>
                    <button type="button" onClick={() => shift(1)} disabled={isCurrent} aria-label={`Later ${periodWord}`} className={`${iconBtn} disabled:opacity-30`}><ChevronRight size={24} /></button>
                </div>
            )}

            {error && <ErrorBox>{error}</ErrorBox>}
            {notice && <p className="m-0 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 px-4 py-3 text-[14px] font-semibold">{notice}</p>}
            {busy && !report && <p className={`m-0 text-[14px] ${MUTED}`}>Counting the numbers...</p>}

            {report && (
                <Card className="overflow-x-auto">
                    <table className="w-full text-[15px] border-collapse min-w-[420px]">
                        <thead>
                            <tr className={`text-left text-[12px] ${MUTED}`}>
                                <th className="py-2 pr-3 font-bold">Line</th>
                                <th className="py-2 pr-3 font-bold text-right">{shortWeek(report.this.from, report.this.to)}</th>
                                <th className="py-2 pr-3 font-bold text-right">Before<span className="block font-semibold">{shortWeek(report.last.from, report.last.to)}</span></th>
                                <th className="py-2 font-bold text-right">Change</th>
                            </tr>
                        </thead>
                        <tbody>
                            {visibleLines(report).map((l, i) => {
                                if (l.kind === 'section') return (
                                    <tr key={i}><td colSpan={4} className="pt-5 pb-1 text-[13px] font-extrabold uppercase tracking-wide text-brand dark:text-violet-300">{l.label}</td></tr>
                                );
                                const a = l.get(report.this); const b = l.get(report.last);
                                const d = a != null && b != null ? a - b : null;
                                return (
                                    <tr key={i} className="border-0 border-t border-solid border-[#F0ECF8] dark:border-night-3">
                                        <td className={`py-2 pr-3 ${l.sub ? 'pl-5 text-[14px]' : ''} ${l.bold ? 'font-extrabold' : ''}`}>
                                            {l.label}
                                            {l.note && <span className={`block text-[11px] font-normal ${MUTED}`}>{l.note}</span>}
                                        </td>
                                        <td className={`py-2 pr-3 text-right tabular-nums ${l.bold ? 'text-[18px] font-extrabold' : 'font-bold'}`}>{num(a)}</td>
                                        <td className={`py-2 pr-3 text-right tabular-nums ${MUTED}`}>{num(b)}</td>
                                        <td className={`py-2 text-right tabular-nums text-[13px] font-bold ${d == null || d === 0 ? MUTED : d > 0 ? 'text-emerald-600' : 'text-red-500'}`}>{d == null ? '' : d > 0 ? `+${num(d)}` : d === 0 ? '0' : num(d)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                    <p className={`m-0 mt-3 text-[12px] ${MUTED}`}>
                        {report.complete ? '' : `This ${periodWord} is not over yet, so its numbers will still grow. `}
                        Course breakdown counts website sign-ups by the course chosen, so it need not add up to course enrollments.
                        Physical stats are typed in per week below; a longer period adds up the whole weeks inside it.
                    </p>
                </Card>
            )}

            {report && (
                <Card>
                    <div className="flex items-center gap-3">
                        <div className="flex-1 min-w-0">
                            <p className="m-0 text-[15px] font-extrabold">{isWeek ? `HQ numbers for ${shortWeek(report.this.from, report.this.to)}` : 'HQ numbers'}</p>
                            <p className={`m-0 text-[12px] ${MUTED}`}>
                                {!isWeek ? 'HQ numbers are entered one week at a time. Choose Week to enter or change them.'
                                    : report.this.hq ? `Last saved ${new Date(report.this.hq.updated_at).toLocaleString('en-GB', { timeZone: 'Africa/Kampala', dateStyle: 'medium', timeStyle: 'short' })}` : 'Not entered yet for this week.'}
                                {report.this.hq_attendance_recorded > 0 ? ` · ${report.this.hq_attendance_recorded} HQ attendances are also recorded in the attendance register.` : ''}
                            </p>
                        </div>
                        {report.can_edit_hq && isWeek && !editing && (
                            <button type="button" onClick={() => setEditing(true)} className="press h-11 px-4 rounded-[14px] bg-brand text-white text-[14px] font-bold border-0 cursor-pointer inline-flex items-center gap-2">
                                <Pencil size={16} /> {hqMissing ? 'Enter' : 'Edit'}
                            </button>
                        )}
                    </div>
                    {editing && <HqForm report={report} onCancel={() => setEditing(false)} onSaved={() => { setEditing(false); setNotice('HQ numbers saved.'); void load(); }} />}
                </Card>
            )}
        </div>
    );
};

const FIELDS: [keyof HqInput, string][] = [
    ['vibe', 'Vibe coding lessons at HQ'],
    ['ai', 'AI Fundamentals lessons at HQ'],
    ['other', 'Other lessons at HQ'],
    ['attendees', 'Students who attended at HQ'],
    ['google', 'Google call AI Fundamentals (calls)'],
    ['googleAttendees', 'Students on the Google calls'],
    ['certificates', 'Certificates issued for HQ lessons'],
];

const HqForm: React.FC<{ report: WeeklyReport; onCancel: () => void; onSaved: () => void }> = ({ report, onCancel, onSaved }) => {
    const h = report.this.hq;
    const s = (v: number | null | undefined) => (v == null ? '' : String(v));
    const [v, setV] = useState<Record<string, string>>({
        vibe: s(h?.vibe_coding_lessons), ai: s(h?.ai_fundamentals_lessons), other: s(h?.other_lessons), attendees: s(h?.hq_attendees),
        google: s(h?.google_call_lessons), googleAttendees: s(h?.google_call_attendees), certificates: s(h?.hq_certificates),
        otherNote: h?.other_lessons_note || '', note: h?.note || '',
    });
    const [saving, setSaving] = useState(false);
    const [err, setErr] = useState<string | null>(null);
    const n = (k: string) => (v[k].trim() === '' ? null : Math.max(0, Math.round(Number(v[k]))));

    const save = async () => {
        if (FIELDS.some(([k]) => v[k].trim() !== '' && !Number.isFinite(Number(v[k])))) { setErr('Use numbers only, or leave a box empty.'); return; }
        setSaving(true); setErr(null);
        const { error } = await saveHqStats(report.from, {
            vibe: n('vibe'), ai: n('ai'), other: n('other'), attendees: n('attendees'), google: n('google'),
            googleAttendees: n('googleAttendees'), certificates: n('certificates'), otherNote: v.otherNote, note: v.note,
        });
        setSaving(false);
        if (error) setErr(error); else onSaved();
    };

    return (
        <div className="mt-3 flex flex-col gap-3">
            <div className="grid sm:grid-cols-2 gap-3">
                {FIELDS.map(([k, label]) => (
                    <label key={k} className="flex flex-col gap-1">
                        <span className="text-[13px] font-bold">{label}</span>
                        <input inputMode="numeric" value={v[k]} onChange={e => setV(x => ({ ...x, [k]: e.target.value.replace(/[^\d]/g, '') }))}
                            className="h-12 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 px-4 text-[16px] font-bold border-0" placeholder="0" />
                    </label>
                ))}
                <label className="flex flex-col gap-1">
                    <span className="text-[13px] font-bold">Which other lessons</span>
                    <input value={v.otherNote} onChange={e => setV(x => ({ ...x, otherNote: e.target.value }))} placeholder="e.g. Digital literacy 2"
                        className="h-12 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 px-4 text-[15px] border-0" />
                </label>
            </div>
            <label className="flex flex-col gap-1">
                <span className="text-[13px] font-bold">Note (optional)</span>
                <input value={v.note} onChange={e => setV(x => ({ ...x, note: e.target.value }))} className="h-12 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 px-4 text-[15px] border-0" />
            </label>
            {err && <ErrorBox>{err}</ErrorBox>}
            <div className="flex gap-2">
                <button type="button" onClick={() => void save()} disabled={saving} className="press h-12 px-5 rounded-[14px] bg-brand text-white text-[15px] font-extrabold border-0 cursor-pointer inline-flex items-center gap-2 disabled:opacity-50">
                    {saving ? <Loader2 size={18} className="animate-spin" /> : <Check size={18} />} Save
                </button>
                <button type="button" onClick={onCancel} className="press h-12 px-5 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 text-inherit text-[15px] font-bold border-0 cursor-pointer">Cancel</button>
            </div>
            <p className={`m-0 text-[12px] ${MUTED}`}>Leave a box empty if you don't know it; it shows as a dash. You can come back and change these any time.</p>
        </div>
    );
};

export default WeeklyNumbersReport;
