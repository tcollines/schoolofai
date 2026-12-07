import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Loader2, RefreshCw } from 'lucide-react';
import { addDay, addMonth, todayDay } from '../../../../lib/marketingAgents';
import { supabaseClient } from '../../../../lib/supabaseClient';
import { MODULES, ALL_ITEMS } from '../../../../content/aiFundamentals';
import { KINDS, periodOf, ReportSwitch, type Kind } from './MarketingReports';
import { Card, ErrorBox } from './agentUi';
import { PagedList } from '../../Pagination';

type Totals = Record<'visits' | 'visitors' | 'app_opens' | 'registrations' | 'accounts' | 'enrolments' | 'active_learners' | 'lessons_completed' | 'minutes_watched' | 'quizzes' | 'certificates', number>;
interface Course { slug: string; title: string; enrolled_total: number; new_enrolments: number; registrations: number; active: number; lessons_completed: number; minutes: number; certificates: number; certificates_total: number }
interface Report {
    totals: Totals; previous: Totals;
    by_source: { source: string; visitors: number; visits: number }[]; by_device: { device: string; visitors: number }[];
    top_pages: { path: string; views: number; visitors: number }[];
    reg_by_source: { source: string; n: number }[]; reg_by_course: { course: string; n: number }[];
    courses: Course[];
    modules: { course: string; module: string; learners: number; lessons_completed: number; minutes: number }[];
    lessons: { course: string; item: string; learners: number; completed: number }[];
    daily: { day: string; visitors: number; registrations: number; active_learners: number; lessons_completed: number }[];
}

const pretty = (s: string) => s.replace(/[-_]/g, ' ').replace(/^./, c => c.toUpperCase());

/** Raw referrer names (domains, app ids) into plain words. */
const SOURCE_NAMES: [RegExp, string][] = [
    [/^accounts\.google/, 'Google sign-in'], [/googlequicksearchbox|^(www\.)?google\./, 'Google search'], [/com\.google\.android\.gm|mail\.google/, 'Gmail'],
    [/facebook|^fb\./, 'Facebook'], [/whatsapp|wa\.me/, 'WhatsApp'], [/instagram/, 'Instagram'], [/tiktok/, 'TikTok'], [/youtube|youtu\.be/, 'YouTube'],
    [/linkedin|lnkd/, 'LinkedIn'], [/(^|\.)t\.co$|twitter|^x\.com/, 'X (Twitter)'], [/baidu/, 'Baidu'], [/bing/, 'Bing'], [/yahoo/, 'Yahoo'],
    [/^app$/, 'Installed app'], [/^website$/, 'Welile website'], [/^direct$/, 'Typed the address or bookmark'], [/^email$/, 'Email links'],
    [/^calendar$/, 'Calendar invites'], [/^outreach$/, 'Outreach messages'], [/^referral$/, 'Agent referral links'],
];
const sourceName = (raw: string) => {
    const k = raw.trim().toLowerCase();
    const hit = SOURCE_NAMES.find(([re]) => re.test(k));
    if (hit) return hit[1];
    const host = k.replace(/^https?:\/\//, '').replace(/^(www|m|l|lm|mobile)\./, '').split('/')[0].split('.');
    return pretty((host.length > 1 ? host[host.length - 2] : host[0]) || 'Other');
};
const mergeSources = (rows: { source: string; visitors: number }[]) => {
    const m = new Map<string, number>();
    rows.forEach(r => { const l = sourceName(r.source); m.set(l, (m.get(l) || 0) + r.visitors); });
    return Array.from(m, ([label, value]) => ({ label, value })).sort((a, b) => b.value - a.value);
};
const VIEWS = [{ id: 'overview', label: 'Summary' }, { id: 'traffic', label: 'Website' }, { id: 'registrations', label: 'Registrations' }, { id: 'learning', label: 'Learning' }, { id: 'courses', label: 'Courses' }] as const;
const courseName = (r: Report | null, slug: string) => r?.courses.find(c => c.slug === slug)?.title || pretty(slug);
const moduleName = (course: string, id: string) => (course === 'ai-fundamentals' && MODULES.find(m => m.id === id)?.title) || pretty(id);
const lessonName = (course: string, id: string) => (course === 'ai-fundamentals' && ALL_ITEMS.find(i => i.id === id)?.title) || pretty(id);
const n = (v: number | undefined) => (v ?? 0).toLocaleString('en-GB');

const Delta: React.FC<{ now: number; before: number }> = ({ now, before }) => {
    if (!before && !now) return <span className="text-[11px] text-[#6B6680] dark:text-slate-400">no change</span>;
    if (!before) return <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">new</span>;
    const pct = Math.round(((now - before) / before) * 100);
    const up = pct >= 0;
    return <span className={`text-[11px] font-bold ${up ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'}`}>{up ? '▲' : '▼'} {Math.abs(pct)}% <span className="font-medium text-[#6B6680] dark:text-slate-400">vs before</span></span>;
};

const Stat: React.FC<{ label: string; k: keyof Totals; r: Report | null; busy: boolean }> = ({ label, k, r, busy }) => (
    <div className="min-w-0">
        <span className="block text-[26px] leading-none font-extrabold tabular-nums">{busy || !r ? '...' : n(r.totals[k])}</span>
        <span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">{label}</span>
        {!busy && r && <Delta now={r.totals[k]} before={r.previous[k]} />}
    </div>
);

const Title: React.FC<{ children: React.ReactNode; hint?: string }> = ({ children, hint }) => (
    <div className="mt-3"><h3 className="m-0 text-[18px] font-extrabold">{children}</h3>{hint && <p className="m-0 mt-0.5 text-[13px] text-[#6B6680] dark:text-slate-400">{hint}</p>}</div>
);

const Bars: React.FC<{ rows: { label: string; value: number }[]; empty?: string }> = ({ rows, empty = 'Nothing in this period.' }) => {
    const max = Math.max(1, ...rows.map(r => r.value));
    if (rows.length === 0) return <p className="m-0 text-[14px] text-[#6B6680] dark:text-slate-400">{empty}</p>;
    return (
        <ul className="m-0 p-0 list-none grid gap-2.5">
            {rows.map(r => (
                <li key={r.label}>
                    <div className="flex justify-between gap-3 text-[14px]"><span className="min-w-0 truncate font-semibold">{r.label}</span><span className="font-extrabold tabular-nums">{n(r.value)}</span></div>
                    <div className="h-2 rounded-full bg-stone-100 dark:bg-slate-800 mt-1"><div className="h-2 rounded-full bg-brand" style={{ width: `${Math.max(3, (r.value / max) * 100)}%` }} /></div>
                </li>
            ))}
        </ul>
    );
};

type Series = 'visitors' | 'registrations' | 'active_learners' | 'lessons_completed';
const SERIES: { id: Series; label: string }[] = [{ id: 'visitors', label: 'Visitors' }, { id: 'registrations', label: 'Registrations' }, { id: 'active_learners', label: 'Studying' }, { id: 'lessons_completed', label: 'Lessons done' }];

/**
 * COO > Reports > Overview. One page for the whole school, with the same Daily / Weekly (Monday to Sunday) / Monthly
 * navigation as the agent reports: website traffic, registrations, learning, and a row for every course.
 * Courses and programmes appear here by themselves as they are added.
 */
const OverviewReports: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const kind: Kind = (['day', 'week', 'month'] as string[]).includes(params.get('rp') || '') ? (params.get('rp') as Kind) : 'day';
    const today = todayDay();
    const rd = params.get('rd') || '';
    const anchor = /^\d{4}-\d{2}-\d{2}$/.test(rd) && rd <= today ? rd : today;
    const { from, to, label } = periodOf(kind, anchor);
    const isCurrent = to >= today;
    const [r, setR] = useState<Report | null>(null);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const view = (VIEWS.find(v => v.id === params.get('rv'))?.id) || 'overview';
    const [series, setSeries] = useState<Series>('visitors');

    const go = (patch: Record<string, string | null>) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'reports');
        Object.entries(patch).forEach(([k, v]) => { if (v === null) next.delete(k); else next.set(k, v); });
        setParams(next);
        window.scrollTo({ top: 0 });
    };
    const shift = (d: number) => { const a = kind === 'day' ? addDay(anchor, d) : kind === 'week' ? addDay(anchor, 7 * d) : addMonth(anchor, d); go({ rd: a >= today ? null : a }); };

    const load = useCallback(async () => {
        setBusy(true);
        const { data, error: e } = await supabaseClient.rpc('admin_report_period', { p_from: from, p_to: to });
        if (e) { setError(e.message); setR(null); } else { setError(null); setR(data as Report); }
        setBusy(false);
    }, [from, to]);
    useEffect(() => { void load(); }, [load]);

    const iconBtn = 'press shrink-0 w-12 h-12 rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer';
    const daily = r?.daily || [];
    const maxDay = Math.max(1, ...daily.map(d => d[series]));

    return (
        <div className="flex flex-col gap-3">
            <ReportSwitch active="overview" onPick={() => go({ rs: 'agents', rv: null })} />
            <div className="flex items-center gap-3">
                <h2 className="m-0 flex-1 text-[22px] font-extrabold tracking-[-0.01em]">School overview</h2>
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
            {error && <ErrorBox>{error.includes('admin_report_period') ? 'The reports are not set up on the database yet.' : error}</ErrorBox>}

            <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" role="tablist" aria-label="Report section">
                {VIEWS.map(v => (
                    <button key={v.id} type="button" role="tab" aria-selected={view === v.id} onClick={() => go({ rv: v.id === 'overview' ? null : v.id })}
                        className={`press shrink-0 min-h-[44px] px-4 rounded-full border-0 cursor-pointer text-[15px] font-extrabold ${view === v.id ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-white dark:bg-night-2 text-ink dark:text-white'}`}>{v.label}</button>
                ))}
            </div>
            {view === 'overview' && (<>
            <Card>
                <div className="grid grid-cols-3 gap-3">
                    <Stat label="Visitors" k="visitors" r={r} busy={busy} />
                    <Stat label="Registered" k="registrations" r={r} busy={busy} />
                    <Stat label="People studying" k="active_learners" r={r} busy={busy} />
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800 grid grid-cols-3 gap-3">
                    <Stat label="Accounts opened" k="accounts" r={r} busy={busy} />
                    <Stat label="Lessons completed" k="lessons_completed" r={r} busy={busy} />
                    <Stat label="Certificates" k="certificates" r={r} busy={busy} />
                </div>
            </Card>
            {kind !== 'day' && daily.length > 1 && (
                <>
                    <Title>Day by day</Title>
                    <Card>
                        <div className="flex flex-wrap gap-2 mb-3">
                            {SERIES.map(s => <button key={s.id} type="button" onClick={() => setSeries(s.id)} className={`press px-3 h-9 rounded-full border-0 cursor-pointer text-[13px] font-bold ${series === s.id ? 'bg-brand text-white' : 'bg-stone-100 dark:bg-slate-800 text-ink dark:text-white'}`}>{s.label}</button>)}
                        </div>
                        <div className="flex items-end gap-[3px] h-[120px]" role="img" aria-label={`${SERIES.find(s => s.id === series)?.label} for each day`}>
                            {daily.map(d => (
                                <div key={d.day} className="flex-1 min-w-0 flex flex-col justify-end h-full" title={`${d.day}: ${d[series]}`}>
                                    <div className="w-full rounded-t bg-brand" style={{ height: `${Math.max(d[series] ? 4 : 1, (d[series] / maxDay) * 100)}%`, opacity: d[series] ? 1 : 0.25 }} />
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between text-[11px] text-[#6B6680] dark:text-slate-400 mt-1"><span>{daily[0].day.slice(5)}</span><span>Highest day: {n(maxDay)}</span><span>{daily[daily.length - 1].day.slice(5)}</span></div>
                    </Card>
                </>
            )}

            </>)}
            {view === 'traffic' && (<>
            <Title hint="People who opened the website or app. Your own admin pages are not counted.">Website traffic</Title>
            <Card>
                <div className="grid grid-cols-3 gap-3">
                    <Stat label="Visitors" k="visitors" r={r} busy={busy} />
                    <Stat label="Page views" k="visits" r={r} busy={busy} />
                    <Stat label="App opens" k="app_opens" r={r} busy={busy} />
                </div>
                {r && r.by_source.length > 0 && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800"><p className="m-0 mb-2 text-[13px] font-bold text-[#6B6680] dark:text-slate-400">Where visitors came from</p><Bars rows={mergeSources(r.by_source)} /></div>}
                {r && r.by_device.length > 0 && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800"><p className="m-0 mb-2 text-[13px] font-bold text-[#6B6680] dark:text-slate-400">Device</p><Bars rows={r.by_device.map(s => ({ label: pretty(s.device), value: s.visitors }))} /></div>}
                {r && r.top_pages.length > 0 && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800"><p className="m-0 mb-2 text-[13px] font-bold text-[#6B6680] dark:text-slate-400">Most visited pages</p><Bars rows={r.top_pages.map(s => ({ label: s.path, value: s.views }))} /></div>}
            </Card>

            </>)}
            {view === 'registrations' && (<>
            <Title hint="People who registered, with or without an account.">Registrations</Title>
            <Card>
                <div className="grid grid-cols-3 gap-3">
                    <Stat label="Registered" k="registrations" r={r} busy={busy} />
                    <Stat label="Accounts opened" k="accounts" r={r} busy={busy} />
                    <Stat label="Course enrolments" k="enrolments" r={r} busy={busy} />
                </div>
                {r && r.reg_by_source.length > 0 && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800"><p className="m-0 mb-2 text-[13px] font-bold text-[#6B6680] dark:text-slate-400">How they registered</p><Bars rows={r.reg_by_source.map(s => ({ label: s.source === 'Free Course Page' ? 'Free course page' : s.source, value: s.n }))} /></div>}
                {r && r.reg_by_course.length > 0 && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800"><p className="m-0 mb-2 text-[13px] font-bold text-[#6B6680] dark:text-slate-400">For which course</p><Bars rows={r.reg_by_course.map(s => ({ label: s.course, value: s.n }))} /></div>}
            </Card>

            </>)}
            {view === 'learning' && (<>
            <Title hint="Studying means opened or watched a lesson in this period.">Learning</Title>
            <Card>
                <div className="grid grid-cols-3 gap-3">
                    <Stat label="People studying" k="active_learners" r={r} busy={busy} />
                    <Stat label="Lessons completed" k="lessons_completed" r={r} busy={busy} />
                    <Stat label="Minutes watched" k="minutes_watched" r={r} busy={busy} />
                </div>
                <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800 grid grid-cols-2 gap-3">
                    <Stat label="Quizzes taken" k="quizzes" r={r} busy={busy} />
                    <Stat label="Certificates issued" k="certificates" r={r} busy={busy} />
                </div>
            </Card>

            <Title hint="Learners who studied each module in this period, most studied first.">Modules studied most</Title>
            {r && r.modules.length === 0 && <Card><p className="m-0 text-[14px]">Nobody studied a module in this period.</p></Card>}
            {r && r.modules.length > 0 && (
                <PagedList items={r.modules} resetKey={`${from}${to}`} className="flex flex-col gap-2">
                    {m => (
                        <Card key={`${m.course}:${m.module}`}>
                            <p className="m-0 text-[12px] font-bold text-[#6B6680] dark:text-slate-400">{courseName(r, m.course)}</p>
                            <p className="m-0 text-[16px] font-extrabold">{moduleName(m.course, m.module)}</p>
                            <p className="m-0 mt-1 text-[14px]"><b>{n(m.learners)}</b> studying · <b>{n(m.lessons_completed)}</b> lessons done · <b>{n(m.minutes)}</b> min</p>
                        </Card>
                    )}
                </PagedList>
            )}

            {r && r.lessons.length > 0 && (
                <>
                    <Title>Most opened lessons</Title>
                    <Card><Bars rows={r.lessons.map(l => ({ label: `${lessonName(l.course, l.item)}`, value: l.learners }))} /></Card>
                </>
            )}
            </>)}
            {view === 'courses' && (<>
            <Title hint="Every course and programme, one row each. New ones appear here automatically.">Courses</Title>
            {r && r.courses.length === 0 && <Card><p className="m-0 text-[14px]">No course activity yet.</p></Card>}
            {r && r.courses.length > 0 && (
                <PagedList items={r.courses} resetKey={`${from}${to}`} className="flex flex-col gap-3">
                    {c => (
                        <Card key={c.slug}>
                            <p className="m-0 text-[17px] font-extrabold">{c.title}</p>
                            <div className="mt-3 grid grid-cols-3 gap-3 text-center">
                                <Stat2 v={c.registrations} l="Registered" /><Stat2 v={c.new_enrolments} l="Enrolled" /><Stat2 v={c.active} l="Studying" />
                                <Stat2 v={c.lessons_completed} l="Lessons done" /><Stat2 v={c.certificates} l="Certificates" /><Stat2 v={c.enrolled_total} l="Enrolled, ever" />
                            </div>
                        </Card>
                    )}
                </PagedList>
            )}

            </>)}
            <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">Days are Kampala days. Weeks run Monday to Sunday. Arrows compare with the period just before.</p>
        </div>
    );
};

const Stat2: React.FC<{ v: number; l: string }> = ({ v, l }) => (
    <div><span className="block text-[22px] leading-none font-extrabold tabular-nums">{n(v)}</span><span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">{l}</span></div>
);

export default OverviewReports;
