import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Loader2, RefreshCw } from 'lucide-react';
import { COURSE_NAME, PersonRow, canonicalCourse, computePeopleMetrics, loadPeople } from '../../lib/peopleMetrics';
import { HqCourse, fetchHqCourses } from '../../lib/hqApi';
import { PagedList } from './Pagination';

const card = 'bg-white dark:bg-night-2 rounded-[22px] border border-stone-100 dark:border-slate-800';
const ugx = (n: number) => `UGX ${Math.round(n).toLocaleString('en-US')}`;

interface CourseItem { name: string; people: PersonRow[]; fee: number | null; hq: boolean }

/** Every course in one list. Each card shows the main numbers and opens that course's full stats. */
const CoursesOverview: React.FC = () => {
    const navigate = useNavigate();
    const [rows, setRows] = useState<PersonRow[] | null>(null);
    const [hqCourses, setHqCourses] = useState<HqCourse[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    const load = useCallback(async (force = false) => {
        setLoading(true);
        const [people, hq] = await Promise.all([loadPeople('ai-fundamentals', { force }), fetchHqCourses()]);
        if (people.error) setError(people.error); else { setError(null); setRows(people.rows); }
        setHqCourses(hq.data || []);
        setLoading(false);
    }, []);
    useEffect(() => { void load(); }, [load]);

    const items = useMemo<CourseItem[]>(() => {
        const people = new Map<string, PersonRow[]>();
        (rows || []).forEach(p => (p.courses || []).forEach(c => { const l = people.get(c) || []; l.push(p); people.set(c, l); }));
        const hq = new Map(hqCourses.map(c => [canonicalCourse(c.title), c] as [string, HqCourse]));
        const names = new Set<string>([COURSE_NAME, ...people.keys(), ...hq.keys()]);
        const list: CourseItem[] = [...names].filter(Boolean).map(name => ({
            name, people: people.get(name) || [], fee: hq.has(name) ? hq.get(name)!.fee_ugx : null, hq: hq.has(name),
        }));
        // the free programme first, then the courses with the most people
        return list.sort((a, b) => (a.name === COURSE_NAME ? -1 : b.name === COURSE_NAME ? 1 : b.people.length - a.people.length || a.name.localeCompare(b.name)));
    }, [rows, hqCourses]);

    const open = (name: string) => navigate(`/learning?tab=stats&course=${encodeURIComponent(name)}`);

    return (
        <div className="space-y-4">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <h1 className="m-0 text-2xl font-extrabold">All courses</h1>
                    <p className="m-0 mt-1 text-sm text-stone-500 dark:text-slate-400">Every course, with how many people are in it. Tap one to see its full stats.</p>
                </div>
                <button type="button" onClick={() => void load(true)} aria-label="Refresh" className="shrink-0 min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[12px] border border-stone-200 dark:border-slate-700 bg-white dark:bg-night-2">
                    {loading ? <Loader2 size={18} className="animate-spin" /> : <RefreshCw size={18} />}
                </button>
            </div>
            {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
            {loading && !rows && <p className="text-sm text-stone-500">Loading...</p>}
            {rows && (
                <PagedList items={items} className="grid gap-3 sm:grid-cols-2">
                    {c => {
                        const m = computePeopleMetrics(c.people);
                        const free = c.name === COURSE_NAME || (c.hq && (c.fee || 0) === 0);
                        return (
                            <div key={c.name} className={`${card} p-4 flex flex-col gap-3`}>
                                <div className="flex items-start justify-between gap-2">
                                    <h2 className="m-0 text-lg font-extrabold leading-tight">{c.name}</h2>
                                    {(free || c.fee) ? (
                                        <span className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${free ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300' : 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-300'}`}>
                                            {free ? 'Free' : ugx(c.fee as number)}
                                        </span>
                                    ) : null}
                                </div>
                                <div className="grid grid-cols-4 gap-2 text-center">
                                    {[['Registered', m.registered], ['Studying', m.studying], ['Completed', m.completed], ['Paid', m.paid]].map(([label, n]) => (
                                        <div key={label as string} className="rounded-[14px] bg-stone-50 dark:bg-slate-800/60 py-2">
                                            <p className="m-0 text-xl font-extrabold">{n as number}</p>
                                            <p className="m-0 text-[10px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">{label as string}</p>
                                        </div>
                                    ))}
                                </div>
                                <button type="button" onClick={() => open(c.name)} className="min-h-[52px] rounded-[14px] bg-brand text-white font-bold text-base inline-flex items-center justify-center gap-2">
                                    <BarChart3 size={18} /> See stats
                                </button>
                            </div>
                        );
                    }}
                </PagedList>
            )}
        </div>
    );
};

export default CoursesOverview;
