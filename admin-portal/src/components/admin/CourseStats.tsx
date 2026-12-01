import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Loader2, RefreshCw } from 'lucide-react';
import {
    COURSE_NAME, GLOSSARY, GroupId, PersonRow, canonicalCourse, computePeopleMetrics, hqLessons, isOnline, loadPeople, pct, startedOnline,
} from '../../lib/peopleMetrics';
import { LESSONS, PhysicalRow, buildPersonLookup, fetchPhysicalAttendance, indexPhysical } from '../../lib/physicalAttendance';
import { CallRow, fetchCallLog, indexCalls } from '../../lib/callLog';
import { Enquiry, HqCourse, HqEnrolment, SheetRow, enrolmentRef, fetchAllSheets, fetchEnquiries, fetchHqCourses, fetchHqEnrolments, ugx } from '../../lib/hqApi';
import { HqClassSheets, HqEnrolled, HqExam, HqMoney, HqVisitors, hqShowMoney, useHqNumbers } from './CourseHqStats';
import { Collapsible } from './Compact';
import { Pagination, usePaged } from './Pagination';
import { channelOf } from './peopleChannels';

const card = 'bg-white dark:bg-night-2 rounded-[22px]';
const PROGRAMME = COURSE_NAME;

/** There is exactly one course called Fundamentals of AI: the free online course and the class at HQ are the same programme. */
const courseLabel = (c: string) => canonicalCourse(c);

/** Highest module a person reached online: m1 to m6, 0 if none. */
const reachedModule = (r: PersonRow, k: number) => {
    const touched = r.modules_touched || [];
    if (touched.includes(`m${k}`) || r.highest_module === `m${k}`) return true;
    const hi = Number((r.highest_module || '').replace(/\D/g, '')) || 0;
    return hi >= k;
};

type Route = 'online' | 'hq' | 'both' | 'none';

const EMPTY_HQ_COURSE: HqCourse = { slug: '', title: '', lessons_count: 0, has_exam: false, fee_ugx: 0, active: false, sort_order: 0 };

/** A big number that opens the matching people list when there is one. */
const Stat: React.FC<{ label: string; value: number; note?: string; tone?: string; to?: string; hint?: string }> = ({ label, value, note, tone = 'text-stone-900 dark:text-white', to, hint }) => {
    const inner = (
        <>
            <p className="m-0 text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">{label}</p>
            <p className={`m-0 mt-1 text-3xl font-extrabold ${tone}`}>{value}</p>
            {note && <p className="m-0 mt-0.5 text-xs text-stone-500 dark:text-slate-400">{note}</p>}
        </>
    );
    const cls = `${card} p-4 text-left block min-h-[44px] border border-stone-100 dark:border-slate-800`;
    return to
        ? <Link to={to} title={hint} className={`${cls} hover:ring-2 hover:ring-violet-200 dark:hover:ring-violet-900 no-underline text-inherit`}>{inner}</Link>
        : <div title={hint} className={cls}>{inner}</div>;
};

/** A horizontal bar with its count and share. */
const Bar: React.FC<{ label: string; sub?: string; n: number; of: number; tone?: string; to?: string }> = ({ label, sub, n, of, tone = 'bg-violet-600', to }) => {
    const body = (
        <div className="py-2">
            <div className="flex items-baseline justify-between gap-3">
                <p className="m-0 text-sm font-semibold">{label}{sub && <span className="block text-xs font-normal text-stone-500 dark:text-slate-400">{sub}</span>}</p>
                <p className="m-0 text-sm shrink-0"><b>{n}</b> <span className="text-stone-500 dark:text-slate-400">· {pct(n, of)}%</span></p>
            </div>
            <div className="mt-1.5 h-2.5 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden"><div className={`h-full rounded-full ${tone}`} style={{ width: `${pct(n, of)}%` }} /></div>
        </div>
    );
    return to ? <Link to={to} className="block no-underline text-inherit min-h-[44px] rounded-[10px] hover:bg-stone-50 dark:hover:bg-slate-800/50 px-1">{body}</Link> : <div className="px-1">{body}</div>;
};

/** Stats for one course. Fundamentals of AI also shows how many people learned online, at HQ (the 3 physical lessons), or both. */
/** Calls per caller, 10 a page. */
const CallerTable: React.FC<{ rows: { name: string; calls: number; reached: number; converted: number }[] }> = ({ rows }) => {
    const paged = usePaged(rows);
    return (
        <div ref={paged.topRef} className="mt-4">
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead><tr className="text-left text-[11px] uppercase tracking-wide text-stone-500 dark:text-slate-400"><th className="py-2 pr-3">Caller</th><th className="py-2 pr-3 text-right">Calls</th><th className="py-2 pr-3 text-right">Reached</th><th className="py-2 text-right">Now converted</th></tr></thead>
                    <tbody>{paged.rows.map(c => (
                        <tr key={c.name} className="border-t border-stone-100 dark:border-slate-800"><td className="py-2.5 pr-3 font-semibold">{c.name}</td><td className="py-2.5 pr-3 text-right">{c.calls}</td><td className="py-2.5 pr-3 text-right">{c.reached}</td><td className="py-2.5 text-right">{c.converted}</td></tr>
                    ))}</tbody>
                </table>
            </div>
            <Pagination paged={paged} />
        </div>
    );
};

const CourseStats: React.FC = () => {
    const [rows, setRows] = useState<PersonRow[] | null>(null);
    const [physical, setPhysical] = useState<ReturnType<typeof indexPhysical> | null>(null);
    const [hqRows, setHqRows] = useState<PhysicalRow[]>([]);
    const [callRows, setCallRows] = useState<CallRow[]>([]);
    const [callNote, setCallNote] = useState<string | null>(null);
    const [hqCourses, setHqCourses] = useState<HqCourse[]>([]);
    const [hqEnrols, setHqEnrols] = useState<HqEnrolment[]>([]);
    const [hqSheet, setHqSheet] = useState<SheetRow[]>([]);
    const [hqEnquiries, setHqEnquiries] = useState<Enquiry[]>([]);
    const [hqNote2, setHqNote2] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [hqNote, setHqNote] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchParams] = useSearchParams();
    const [course, setCourse] = useState<string>(() => searchParams.get('course') || COURSE_NAME);

    const load = useCallback(async () => {
        setLoading(true);
        const [people, hq, log, hc, he, hq2] = await Promise.all([loadPeople(), fetchPhysicalAttendance(), fetchCallLog(), fetchHqCourses(), fetchHqEnrolments(null), fetchEnquiries()]);
        const sheets = await fetchAllSheets((hc.data || []).map(c => c.slug));
        setHqCourses(hc.data || []); setHqEnrols(he.data || []); setHqEnquiries(hq2.data || []); setHqSheet(sheets.rows);
        const bad = [hc, he, hq2].find(x => !x.ok);
        setHqNote2(bad ? `HQ course information could not be loaded (${bad.error}). The HQ numbers may read zero.` : sheets.error ? `Class attendance could not be loaded (${sheets.error}).` : null);
        if (people.error) setError(people.error); else { setError(null); setRows(people.rows); }
        setPhysical(() => indexPhysical(hq.rows));
        setHqRows(hq.rows);
        setCallRows(log.rows);
        setCallNote(log.error ? `The call log could not be loaded (${log.error}). The calling numbers may read zero.` : null);
        setHqNote(hq.error ? `HQ attendance could not be loaded (${hq.error}). The HQ numbers below may read zero.` : null);
        setLoading(false);
    }, []);
    useEffect(() => { void load(); }, [load]);

    const courses = useMemo(() => {
        const m = new Map<string, number>();
        (rows || []).forEach(p => (p.courses || []).forEach(c => m.set(c, (m.get(c) || 0) + 1)));
        // Courses taught at HQ appear even before anyone is enrolled
        hqCourses.forEach(c => { const t = canonicalCourse(c.title); if (t && !m.has(t)) m.set(t, 0); });
        const list = [...m.entries()].sort((a, b) => b[1] - a[1]);
        // The programme always comes first, even before anyone is in it
        if (!m.has(COURSE_NAME)) list.unshift([COURSE_NAME, 0]);
        else { const i = list.findIndex(x => x[0] === COURSE_NAME); list.unshift(list.splice(i, 1)[0]); }
        return list;
    }, [rows, hqCourses]);

    const pop = useMemo(() => (rows || []).filter(p => (p.courses || []).includes(course)), [rows, course]);
    const lessonsFor = physical || undefined;
    const callIndex = useMemo(() => indexCalls(callRows), [callRows]);
    const m = useMemo(() => computePeopleMetrics(pop, lessonsFor, callIndex), [pop, lessonsFor, callIndex]);
    const isProgramme = course === COURSE_NAME;
    const q = `course=${encodeURIComponent(course)}`;
    const link = (g: GroupId) => `/people?${q}&stage=${g}`;

    const routeOf = (r: PersonRow): Route => {
        const hq = hqLessons(r, lessonsFor).length > 0;
        const on = startedOnline(r);
        return hq && on ? 'both' : hq ? 'hq' : on ? 'online' : 'none';
    };

    const detail = useMemo(() => {
        const accounts = pop.filter(r => r.has_account);
        const modules = [1, 2, 3, 4, 5, 6].map(k => ({ k, n: accounts.filter(r => reachedModule(r, k)).length }));
        const live = pop.filter(r => (r.live_count || 0) > 0 || r.stage === 'Joined live').length;
        const callRows = pop.filter(r => !isOnline(r));
        const callAtHq = callRows.filter(r => hqLessons(r, lessonsFor).length > 0).length;
        const agentToAccount = pop.filter(r => channelOf(r) === 'Registered by an agent' && r.has_account).length;
        const paidBy: Record<Route, number> = { online: 0, hq: 0, both: 0, none: 0 };
        pop.forEach(r => { if (r.paid_enrolled) paidBy[routeOf(r)]++; });
        const hqWalkIns = pop.filter(r => channelOf(r) === 'Registered by an agent' && hqLessons(r, lessonsFor).length > 0).length;
        return { modules, live, callAtHq, agentToAccount, paidBy, hqWalkIns, started: m.studying + m.joinedLive + m.completed };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [pop, lessonsFor, m]);

    // The HQ course that matches the picked course (by its canonical name), and its own records
    const hqCourse = useMemo(() => hqCourses.find(c => canonicalCourse(c.title) === course) || null, [hqCourses, course]);
    const courseEnrols = useMemo(() => (hqCourse ? hqEnrols.filter(e => e.course_slug === hqCourse.slug) : []), [hqCourse, hqEnrols]);
    const courseSheet = useMemo(() => (hqCourse ? hqSheet.filter(r => r.course_slug === hqCourse.slug) : []), [hqCourse, hqSheet]);
    const courseEnquiries = useMemo(() => (hqCourse ? hqEnquiries.filter(q => q.course_slug === hqCourse.slug || (!q.course_slug && isProgramme)) : []), [hqCourse, hqEnquiries, isProgramme]);

    const dq = useHqNumbers(hqCourse || EMPTY_HQ_COURSE, courseEnrols, courseSheet, courseEnquiries);

    // Do the numbers agree? Every check uses the same rows as the cards above.
    const checks = useMemo(() => {
        const all = rows || [];
        const known = buildPersonLookup(all.map(r => ({ key: r.key, email: r.email, phone: r.phone })));
        const orphanMarks = hqRows.filter(x => !known({ key: x.person_key, email: x.email, phone: x.phone }));
        const orphanNames = [...new Set(orphanMarks.map(x => (x.person_name || x.person_key || 'unknown').trim()))];
        const orphanCalls = callRows.filter(x => !known({ key: x.person_key, email: x.email, phone: x.phone }));
        const sum4 = m.onlineOnly + m.physicalOnly + m.both + m.notYetAny;
        const journey = m.notStarted + m.studying + m.joinedLive + m.completed;
        type Check = { ok: boolean; warn?: boolean; title: string; bad: string };
        // HQ checks, when this course is taught at HQ
        const hqChecks: Check[] = [];
        if (hqCourse) {
            const names = (list: string[]) => `${list.slice(0, 10).join(', ')}${list.length > 10 ? ` and ${list.length - 10} more` : ''}`;
            const orphanEnrols = courseEnrols.filter(e => !known(enrolmentRef(e)));
            const enrolLookup = buildPersonLookup(courseEnrols.map(enrolmentRef));
            const orphanSheet = courseSheet.filter(r => !enrolLookup({ key: r.person_key, email: r.email, phone: r.phone }));
            const overrides = courseEnrols.filter(e => e.status === 'graduated' && hqCourse.has_exam && e.exam_result !== 'passed');
            const over = courseEnrols.filter(e => (e.paid_ugx || 0) > (e.fee_ugx || 0));
            const orphanVisits = courseEnquiries.filter(q => q.outcome === 'registered' && !known({ key: q.converted_key, email: q.email, phone: q.phone }));
            hqChecks.push(
                { ok: orphanEnrols.length === 0, title: orphanEnrols.length === 0 ? `All ${courseEnrols.length} HQ enrolments match a registered person` : `${orphanEnrols.length} HQ enrolments match nobody`, bad: `These enrolments are not on the registered list: ${names(orphanEnrols.map(e => e.person_name || e.person_key))}.` },
                { ok: orphanSheet.length === 0, title: orphanSheet.length === 0 ? `All ${courseSheet.length} class attendance marks match an enrolment` : `${orphanSheet.length} class attendance marks match no enrolment`, bad: `Marks exist for people who are not enrolled in this course: ${names([...new Set(orphanSheet.map(r => r.person_name || r.person_key))])}.` },
                { ok: overrides.length === 0, warn: overrides.length > 0, title: overrides.length === 0 ? 'Every graduate has the exam passed' : `${overrides.length} graduated by override (exam not passed)`, bad: `These people graduated without a passed exam, so a manager overrode it: ${names(overrides.map(e => e.person_name || e.person_key))}.` },
                { ok: over.length === 0, title: over.length === 0 ? 'Nobody has paid more than their fee' : `${over.length} paid more than the fee`, bad: `Paid is more than the fee for: ${names(over.map(e => e.person_name || e.person_key))}. Check the amounts.` },
                { ok: orphanVisits.length === 0, title: orphanVisits.length === 0 ? 'Every visitor marked registered matches a person' : `${orphanVisits.length} visitors marked registered match nobody`, bad: `These visitors are marked registered but no person matches them: ${names(orphanVisits.map(q => q.visitor_name || q.phone || q.email || 'unknown'))}.` },
            );
        }
        const base: Check[] = [
            { ok: m.registered === m.online + m.needsCall, title: `Registered ${m.registered} = Online ${m.online} + Needs a call ${m.needsCall}`,
                bad: `Registered is ${m.registered} but Online plus Needs a call is ${m.online + m.needsCall}. Someone is counted in both routes or in neither.` },
            { ok: m.online === m.hasAccount + m.invitePending, title: `Online ${m.online} = Has an account ${m.hasAccount} + Invite pending ${m.invitePending}`,
                bad: `Online is ${m.online} but Has an account plus Invite pending is ${m.hasAccount + m.invitePending}. Someone with an email is in neither box.` },
            { ok: m.hasAccount === journey, title: `Has an account ${m.hasAccount} = Not started ${m.notStarted} + Studying ${m.studying} + Joined a live class ${m.joinedLive} + Completed ${m.completed}`,
                bad: `Has an account is ${m.hasAccount} but the four journey steps add up to ${journey}. Someone with an account is in no step, or in two.` },
            { ok: sum4 === m.registered, title: `Online only ${m.onlineOnly} + At HQ only ${m.physicalOnly} + Both ${m.both} + Not started ${m.notYetAny} = Registered ${m.registered}`,
                bad: `The four learning boxes add up to ${sum4} but Registered is ${m.registered}.` },
            { ok: orphanMarks.length === 0, title: orphanMarks.length === 0 ? `All ${hqRows.length} HQ attendance marks match a registered person` : `${orphanMarks.length} HQ marks match nobody`,
                bad: `These people were marked at HQ but are not on the registered list: ${orphanNames.slice(0, 12).join(', ')}${orphanNames.length > 12 ? ` and ${orphanNames.length - 12} more` : ''}. Register them, or fix the spelling of their phone or email.` },
            { ok: orphanCalls.length === 0, title: orphanCalls.length === 0 ? `All ${callRows.length} logged calls match a registered person` : `${orphanCalls.length} logged calls match nobody`,
                bad: `${orphanCalls.length} calls were logged for people who are not on the registered list, so they are left out of the calling numbers.` },
        ];
        return [...base, ...hqChecks];
    }, [rows, hqRows, callRows, m, hqCourse, courseEnrols, courseSheet, courseEnquiries]);

    const failing = checks.filter(c => !c.ok).length;
    const ChecksPanel = (
        <Collapsible title="Do the numbers agree?" summary={failing === 0 ? `All ${checks.length} checks agree` : `${failing} of ${checks.length} need a look`}>
            <p className="m-0 mb-3 text-xs text-stone-500 dark:text-slate-400">These checks use the same people, calls, HQ marks and class records as every card on this page. Green means the numbers add up. Amber is worth a look. Red says what is off.</p>
            <ul className="m-0 p-0 list-none space-y-2">
                {checks.map((c, i) => {
                    const tone = c.ok ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30' : c.warn ? 'border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30' : 'border-red-200 bg-red-50 dark:border-red-900 dark:bg-red-950/30';
                    const dotTone = c.ok ? 'bg-emerald-600' : c.warn ? 'bg-amber-500' : 'bg-red-600';
                    return (
                        <li key={i} className={`flex items-start gap-3 rounded-[12px] border p-3 ${tone}`}>
                            <span aria-hidden className={`shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full text-white text-sm font-bold ${dotTone}`}>{c.ok ? '✓' : c.warn ? '!' : '✕'}</span>
                            <p className="m-0 text-sm"><span className="sr-only">{c.ok ? 'Agrees: ' : c.warn ? 'Worth a look: ' : 'Does not agree: '}</span><b>{c.title}</b>{!c.ok && <span className={`block mt-0.5 ${c.warn ? 'text-amber-800 dark:text-amber-300' : 'text-red-700 dark:text-red-300'}`}>{c.bad}</span>}</p>
                        </li>
                    );
                })}
            </ul>
        </Collapsible>
    );

    const tiles = 'grid grid-cols-2 md:grid-cols-4 gap-3';
    const subHead = 'm-0 mt-4 mb-2 text-xs font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400';
    const callsMade = m.followUpContacted + m.followUpInterested + m.followUpConverted + m.followUpNotInterested;

    return (
        <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h1 className="m-0 text-2xl font-extrabold">Course stats {isProgramme && <span className="align-middle ml-1 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300">Free online course</span>}</h1>
                    <p className="m-0 mt-1 text-sm text-stone-500 dark:text-slate-400">How many people join each course, how they learn (online, or at HQ), and who goes on to pay.</p>
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <select
                        value={course}
                        onChange={e => setCourse(e.target.value)}
                        aria-label="Choose a course"
                        className="flex-1 sm:flex-none min-h-[44px] rounded-[12px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-night-2 px-3 py-2 text-sm font-semibold"
                    >
                        {courses.map(([c, n]) => <option key={c} value={c}>{courseLabel(c)} ({n})</option>)}
                    </select>
                    <button onClick={() => void load()} aria-label="Refresh" className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[12px] border border-stone-200 dark:border-slate-700"><RefreshCw size={16} className={loading ? 'animate-spin' : ''} /></button>
                </div>
            </div>

            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {hqNote2 && <p role="status" className="text-sm text-amber-700 dark:text-amber-400">{hqNote2}</p>}
            {callNote && isProgramme && <p role="status" className="text-sm text-amber-700 dark:text-amber-400">{callNote}</p>}
            {hqNote && isProgramme && <p role="status" className="text-sm text-amber-700 dark:text-amber-400">{hqNote}</p>}
            {!rows && !error && <div className="flex items-center gap-2 text-stone-500"><Loader2 className="animate-spin" size={18} /> Loading course stats...</div>}

            {rows && (
                <>
                    {/* The one set of headline counts. Each number appears here once; the sections below hold the detail. */}
                    <div className={isProgramme ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3' : 'grid grid-cols-2 md:grid-cols-3 gap-3'}>
                        <Stat label={GLOSSARY.all.label} value={m.registered} to={`/people?${q}`} hint={GLOSSARY.all.definition} />
                        <Stat label={GLOSSARY.account.label} value={m.hasAccount} to={link('account')} hint={GLOSSARY.account.definition} note={`${pct(m.hasAccount, m.registered)}% of registered`} tone="text-violet-700 dark:text-violet-300" />
                        {isProgramme && <Stat label={GLOSSARY.studying.label} value={m.studying} to={link('studying')} hint={GLOSSARY.studying.definition} tone="text-sky-700 dark:text-sky-300" />}
                        {isProgramme && <Stat label={GLOSSARY.completed.label} value={m.completed} to={link('completed')} note={`${pct(m.completed, m.hasAccount)}% of accounts`} tone="text-emerald-700 dark:text-emerald-400" hint={GLOSSARY.completed.definition} />}
                        <Stat label={GLOSSARY.paid.label} value={m.paid} to={link('paid')} hint={GLOSSARY.paid.definition} note={`${pct(m.paid, m.registered)}% of registered`} tone="text-emerald-700 dark:text-emerald-400" />
                    </div>
                    {!isProgramme && !hqCourse && <p className="m-0 text-xs text-stone-500 dark:text-slate-400">Lesson and HQ tracking is set up for Fundamentals of AI. For other courses we show who signed up and who paid.</p>}

                    {isProgramme && (
                        <>
                            <Collapsible title="How people learn" summary={`Online only ${m.onlineOnly} · At HQ only ${m.physicalOnly} · Both ${m.both} · Not started ${m.notYetAny}`}>
                                <p className="m-0 mb-3 text-xs text-stone-500 dark:text-slate-400">Every registered person is in exactly one box: online only, at HQ only, both, or not started anywhere yet. The four boxes add up to Registered.</p>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                    <Stat label="Online only" value={m.onlineOnly} tone="text-violet-700 dark:text-violet-300" hint="Started lessons online and has not been to HQ." />
                                    <Stat label="At HQ only" value={m.physicalOnly} tone="text-emerald-700 dark:text-emerald-400" hint="Attended at HQ and has not started lessons online." />
                                    <Stat label={GLOSSARY.both.label} value={m.both} to={link('both')} tone="text-teal-700 dark:text-teal-300" hint={GLOSSARY.both.definition} />
                                    <Stat label="Not started anywhere" value={m.notYetAny} to={link('notyet')} tone="text-amber-700 dark:text-amber-400" hint={GLOSSARY.notyet.definition} />
                                </div>
                                <p className="m-0 mt-3 text-xs text-stone-500 dark:text-slate-400">Learning online = {m.onlineOnly + m.both}. Learning at HQ = {m.physicalAny}. Started lessons online means at least one lesson done, a live class joined, or finished.</p>
                            </Collapsible>

                            <Collapsible title="Progress by module" summary={`Started lessons ${detail.started} · Joined a live class ${detail.live} · Completed ${m.completed}`}>
                                <p className="m-0 mb-3 text-xs text-stone-500 dark:text-slate-400">People with an account study recorded lessons and join live classes. Bars show the share of people with an account.</p>
                                <div className="grid grid-cols-2 gap-3 mb-3">
                                    <Stat label="Started lessons" value={detail.started} note={`${pct(detail.started, m.hasAccount)}% of accounts`} hint="Has done a lesson, joined a live class, or finished." />
                                    <Stat label="Joined a live class" value={detail.live} to={link('live')} note="at least one class" tone="text-teal-700 dark:text-teal-300" hint="Attended at least one live class, whatever else they have done." />
                                </div>
                                <p className="m-0 mb-1 text-xs font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">Reached each module online</p>
                                {detail.modules.map(x => <Bar key={x.k} label={`Module ${x.k}`} n={x.n} of={m.hasAccount} />)}
                            </Collapsible>
                        </>
                    )}

                    {(isProgramme || hqCourse) && (
                        <Collapsible
                            title="Class attendance (HQ lessons)"
                            summary={isProgramme ? `Came to HQ ${m.physicalAny} · Attended all 3: ${m.physicalAll3}` : `${dq.total} enrolled · ${dq.byStatus.graduated || 0} graduated`}
                        >
                            {isProgramme && (
                                <>
                                    <p className="m-0 mb-2 text-xs text-stone-500 dark:text-slate-400">3 lessons at HQ cover the same 6 modules. Staff mark attendance on the HQ attendance tab or on each person when they follow them up. Bars show the share of everyone registered.</p>
                                    {LESSONS.map(l => (
                                        <Bar key={l.no} label={`Lesson ${l.no}`} sub={l.modules} n={l.no === 1 ? m.physicalLesson1 : l.no === 2 ? m.physicalLesson2 : m.physicalLesson3} of={m.registered} tone="bg-emerald-600" to={link('hq')} />
                                    ))}
                                    <div className="grid grid-cols-3 gap-3 mt-3">
                                        <Stat label="Attended all 3" value={m.physicalAll3} to={link('hq3')} tone="text-emerald-700 dark:text-emerald-400" hint={GLOSSARY.hq3.definition} />
                                        <Stat label="2 or more" value={m.physicalTwoPlus} to={link('hq')} hint="Attended two or three lessons at HQ." />
                                        <Stat label="Exactly 1" value={m.physicalAny - m.physicalTwoPlus} to={link('hq')} hint="Attended only one lesson at HQ." />
                                    </div>
                                    <div className="grid grid-cols-2 gap-3 mt-3">
                                        <Stat label="Agent-registered, came to HQ" value={detail.hqWalkIns} to={`/people?${q}&channel=${encodeURIComponent('Registered by an agent')}&stage=hq`} note="includes walk-ins registered at the front desk" hint="Registered by an agent (including walk-ins registered at HQ) and has attended at least one lesson." tone="text-emerald-700 dark:text-emerald-400" />
                                        <Stat label="Came to HQ, any way" value={m.physicalAny} to={link('hq')} note="everyone with an HQ lesson" hint={GLOSSARY.hq.definition} />
                                    </div>
                                </>
                            )}
                            {hqCourse && (
                                <>
                                    <HqEnrolled hq={hqCourse} d={dq} />
                                    <HqClassSheets d={dq} />
                                </>
                            )}
                        </Collapsible>
                    )}

                    {hqCourse && hqCourse.has_exam && (
                        <Collapsible title="Exams and results (passed / failed / absent)" summary={`Took the exam ${dq.taken} · Passed ${dq.passed} · Failed ${dq.failed} · Absent ${dq.absent}`}>
                            <HqExam d={dq} />
                        </Collapsible>
                    )}

                    {isProgramme && (
                        <Collapsible title="Calls and follow-up" summary={`Needs a call ${m.needsCall} · Called ${m.calledAny} · Reached ${m.reached} · Call back due ${m.callBackDue}`}>
                            <p className="m-0 mb-3 text-xs text-stone-500 dark:text-slate-400">{GLOSSARY.call.definition} Calls are made by staff from the Front desk; each person is counted once, by their most recent call.</p>
                            <div className={tiles}>
                                <Stat label={GLOSSARY.call.label} value={m.needsCall} to={link('call')} tone="text-amber-700 dark:text-amber-400" note={`${pct(m.needsCall, m.registered)}% of registered · ${m.notCalledYet} not called yet`} hint={GLOSSARY.call.definition} />
                                <Stat label="Called" value={m.calledAny} note={`${m.calledToday} today · ${m.calledThisWeek} in 7 days`} hint="People with at least one logged call." />
                                <Stat label="Reached" value={m.reached} note={`${m.noAnswer} no answer`} tone="text-emerald-700 dark:text-emerald-400" hint="Their latest call reached them." />
                                <Stat label="Call back due" value={m.callBackDue} tone="text-amber-700 dark:text-amber-400" note="follow-up date is today or earlier" hint="Latest call has a call-back date that has come, and they have not converted." />
                            </div>
                            <p className={subHead}>Follow-up status</p>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                <Stat label="To contact" value={m.followUpNew} />
                                <Stat label="Contacted" value={m.followUpContacted} />
                                <Stat label="Interested" value={m.followUpInterested} />
                                <Stat label="Converted" value={m.followUpConverted} />
                                <Stat label="Not interested" value={m.followUpNotInterested} />
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-3">
                                <Stat label="Moved past To contact" value={callsMade} note={`${m.followUpNew} still To contact`} hint="People with no email whose follow-up status is anything other than To contact." />
                                <Stat label="Needs a call, came to HQ" value={detail.callAtHq} note="came to at least one lesson" tone="text-emerald-700 dark:text-emerald-400" hint="People with no email who have attended at HQ." />
                                <Stat label="Agent-registered, now online" value={detail.agentToAccount} to={`/people?${q}&channel=${encodeURIComponent('Registered by an agent')}&stage=account`} note="have an account now" tone="text-violet-700 dark:text-violet-300" hint="Registered by an agent and have since opened an account." />
                            </div>
                            <p className={subHead}>Reached people, by what they want next</p>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                                <Stat label="Online" value={m.interestedByNextStep.online} />
                                <Stat label="Recorded lessons" value={m.interestedByNextStep.recorded} />
                                <Stat label="HQ lessons" value={m.interestedByNextStep.hq} />
                                <Stat label="Paid course" value={m.interestedByNextStep.paid} />
                                <Stat label="Converted from calls" value={m.convertedFromCalls} tone="text-emerald-700 dark:text-emerald-400" hint="Were called and now are converted, have an account, or came to HQ." />
                            </div>
                            {m.perCaller.length > 0 ? (
                                <CallerTable rows={m.perCaller} />
                            ) : <p className="m-0 mt-4 text-sm text-stone-500 dark:text-slate-400">No calls logged yet. Use the Calls tab on the Front desk.</p>}
                        </Collapsible>
                    )}

                    {(isProgramme || (hqCourse && hqShowMoney(hqCourse, dq))) && (
                        <Collapsible
                            title="Fees and payments (UGX)"
                            summary={[isProgramme ? `People who paid ${m.paid}` : '', hqCourse && hqShowMoney(hqCourse, dq) ? `Paid ${ugx(dq.paid)} · balance ${ugx(dq.balance)}` : ''].filter(Boolean).join(' · ')}
                        >
                            {isProgramme && (
                                <>
                                    <p className="m-0 mb-2 text-xs text-stone-500 dark:text-slate-400">{GLOSSARY.paid.definition}</p>
                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                        <Stat label="Paid, online only" value={detail.paidBy.online} note={`of ${m.onlineOnly} online only`} />
                                        <Stat label="Paid, at HQ only" value={detail.paidBy.hq} note={`of ${m.physicalOnly} at HQ only`} />
                                        <Stat label="Paid, both" value={detail.paidBy.both} note={`of ${m.both} both`} />
                                        <Stat label="Paid, not started" value={detail.paidBy.none} note={`of ${m.notYetAny} not started`} />
                                    </div>
                                </>
                            )}
                            {hqCourse && hqShowMoney(hqCourse, dq) && <HqMoney d={dq} />}
                        </Collapsible>
                    )}

                    {hqCourse && (
                        <Collapsible title="Visitors and sources" summary={`${dq.visitors} visitors · ${dq.registered} registered · ${dq.sources.length} source${dq.sources.length === 1 ? '' : 's'}`}>
                            <HqVisitors d={dq} />
                        </Collapsible>
                    )}

                    {(isProgramme || hqCourse) && ChecksPanel}
                </>
            )}
        </div>
    );
};

export default CourseStats;
