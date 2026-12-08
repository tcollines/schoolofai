import React from 'react';
import { Link } from 'react-router-dom';
import { COURSE_DEFS, CourseDef } from '../../src/content/courses';
import { useFreeCourse } from '../../src/hooks/useFreeCourse';

type Tab = 'ongoing' | 'done' | 'certs';

const Row: React.FC<{ def: CourseDef; uid?: string; tab: Tab }> = ({ def, uid, tab }) => {
    const s = useFreeCourse(uid, def.slug);
    const base = `/learn/${def.slug}`;
    const complete = !!s.cert;
    if (!(s.enrolled || s.started || complete)) return null;
    if (tab === 'ongoing' && complete) return null;
    if (tab !== 'ongoing' && !complete) return null;
    const to = complete ? `${base}/certificate` : s.nextItemId ? `${base}/item/${s.nextItemId}` : `${base}/final`;
    return (
        <Link to={to} className="press block rounded-[22px] bg-white dark:bg-night-2 p-4 text-ink dark:text-white no-underline">
            <span className="px-2 py-[3px] rounded-[6px] bg-lime-100 text-[#3F4A1C] text-[11px] font-extrabold uppercase">Free · certificate</span>
            <p className="mt-2 mb-0 text-[16px] font-extrabold leading-snug">{def.COURSE.title}</p>
            {complete ? (
                <p className="mt-1.5 mb-0 text-[13px] font-bold text-brand dark:text-violet-300">Completed. View your certificate</p>
            ) : (
                <>
                    <div className="mt-3 flex items-center gap-2.5">
                        <div className="flex-1 h-1.5 rounded-full bg-[#EEEBF6] dark:bg-night-3 overflow-hidden"><div className="h-full bg-brand" style={{ width: `${s.pct}%` }} /></div>
                        <span className="text-[12px] font-bold">{s.pct}%</span>
                    </div>
                    <p className="mt-1.5 mb-0 text-[12px] text-[#6B6680] dark:text-slate-400">{s.done} of {s.total} items{s.nextItemTitle ? ` · Next: ${s.nextItemTitle}` : ''}</p>
                </>
            )}
        </Link>
    );
};

/** My-learning rows for every free course after AI Fundamentals, shown only once the student has joined them. */
const PhoneExtraCourses: React.FC<{ uid?: string; tab: Tab }> = ({ uid, tab }) => (
    <>{COURSE_DEFS.slice(1).map(d => <Row key={d.slug} def={d} uid={uid} tab={tab} />)}</>
);

export default PhoneExtraCourses;
