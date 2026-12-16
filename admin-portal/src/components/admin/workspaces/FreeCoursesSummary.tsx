import React, { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { supabaseClient } from '../../../lib/supabaseClient';
import { ADMIN_COURSES } from '../../../content/courses';
import { LinkCard, Notice } from './WorkspaceUi';

/** Per free course: enrolled, started, certified and active in the last 7 days. One small server call (admin_free_courses_summary). */
export interface FreeCourseRow { slug: string; enrolled: number; started: number; certified: number; active_7d: number }

export function useFreeCoursesSummary() {
    const [rows, setRows] = useState<FreeCourseRow[] | null>(null);
    const [err, setErr] = useState<string | null>(null);
    useEffect(() => {
        let live = true;
        void (async () => {
            try {
                const { data, error } = await supabaseClient.rpc('admin_free_courses_summary');
                if (!live) return;
                if (error) { setErr('Could not load the free course numbers.'); return; }
                const bySlug = new Map(((data || []) as FreeCourseRow[]).map(r => [r.slug, r]));
                // Same order as the course catalogue; courses with no learners yet still show with zeros
                setRows(ADMIN_COURSES.map(c => bySlug.get(c.slug) || { slug: c.slug, enrolled: 0, started: 0, certified: 0, active_7d: 0 }));
            } catch { if (live) setErr('Could not load the free course numbers.'); }
        })();
        return () => { live = false; };
    }, []);
    return { rows, err };
}

const short = (slug: string) => ADMIN_COURSES.find(c => c.slug === slug)?.COURSE.short || slug;
const n = (x: number) => x.toLocaleString();

/** COO: one compact table, one row per course. Tap a row to open that course's full numbers. */
export const FreeCoursesTable: React.FC<{ go: (path: string) => void }> = ({ go }) => {
    const { rows, err } = useFreeCoursesSummary();
    if (err) return <Notice>{err}</Notice>;
    const total = (k: keyof Omit<FreeCourseRow, 'slug'>) => (rows || []).reduce((s, r) => s + (Number(r[k]) || 0), 0);
    const cols = 'grid grid-cols-[minmax(0,1fr)_repeat(4,minmax(44px,auto))] gap-x-3 items-center';
    return (
        <div className="rounded-[18px] bg-white dark:bg-night-2 px-3 py-2 text-ink dark:text-white">
            <div className={`${cols} px-1 py-2 text-[10px] font-bold uppercase tracking-wide text-[#6B6680] dark:text-slate-400`}>
                <span>Course</span><span className="text-right">Enrolled</span><span className="text-right">Started</span><span className="text-right">Certified</span><span className="text-right">Active 7d</span>
            </div>
            {!rows && <p className="m-0 px-1 py-3 text-sm text-[#6B6680] dark:text-slate-400">Loading...</p>}
            {rows?.map(r => (
                <button key={r.slug} type="button" onClick={() => go(`/learning?tab=free&course=${r.slug}`)}
                    className={`press w-full ${cols} px-1 py-2.5 border-0 border-t border-stone-100 dark:border-slate-800 bg-transparent cursor-pointer text-left text-ink dark:text-white text-[14px] tabular-nums`}>
                    <span className="font-bold truncate">{short(r.slug)}</span>
                    <span className="text-right">{n(r.enrolled)}</span><span className="text-right">{n(r.started)}</span>
                    <span className="text-right font-extrabold">{n(r.certified)}</span><span className="text-right">{n(r.active_7d)}</span>
                </button>
            ))}
            {rows && (
                <div className={`${cols} px-1 py-2.5 border-t border-stone-200 dark:border-slate-700 text-[14px] font-extrabold tabular-nums`}>
                    <span>All {rows.length} courses</span>
                    <span className="text-right">{n(total('enrolled'))}</span><span className="text-right">{n(total('started'))}</span>
                    <span className="text-right">{n(total('certified'))}</span><span className="text-right">{n(total('active_7d'))}</span>
                </div>
            )}
        </div>
    );
};

/** CEO: a single line with the totals, opening the full free course page. */
export const FreeCoursesLine: React.FC<{ go: (path: string) => void }> = ({ go }) => {
    const { rows } = useFreeCoursesSummary();
    const sum = (k: 'enrolled' | 'certified') => (rows || []).reduce((s, r) => s + (Number(r[k]) || 0), 0);
    const sub = rows ? `${rows.length} courses · ${n(sum('enrolled'))} enrolled · ${n(sum('certified'))} certified` : `${ADMIN_COURSES.length} courses · loading numbers...`;
    return <LinkCard title="Free courses" sub={sub} icon={<GraduationCap size={22} />} onClick={() => go('/learning?tab=free')} />;
};
