import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardCheck } from 'lucide-react';
import { supabase } from '../../src/lib/supabaseClient';

interface OpenExam { slug: string; title: string; subtitle?: string; duration_minutes?: number; audience: string; questions: number }

/** Exams that are open and switched on for the website. Renders nothing when there are none. */
const ExamBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
    const [list, setList] = useState<OpenExam[]>([]);
    useEffect(() => {
        supabase.rpc('exams_open').then(({ data, error }) => { if (!error && Array.isArray(data)) setList(data as OpenExam[]); }, () => undefined);
    }, []);
    if (list.length === 0) return null;
    return (
        <section aria-label="Exams you can take now" className={`grid gap-3 ${className}`}>
            {list.map(x => (
                <Link key={x.slug} to={`/exam/${x.slug}`} className="press rounded-[24px] bg-white dark:bg-night-2 border-2 border-brand/20 px-5 sm:px-7 py-4 flex items-center gap-4 no-underline text-ink dark:text-white">
                    <span className="shrink-0 w-12 h-12 rounded-full bg-brand text-white grid place-items-center"><ClipboardCheck size={24} /></span>
                    <span className="min-w-0 flex-1">
                        <span className="block text-[11px] font-extrabold tracking-[0.1em] uppercase text-brand dark:text-violet-300">Exam open now{x.audience === 'registered' ? ' · log in to take it' : ' · no login needed'}</span>
                        <span className="block mt-0.5 text-[18px] sm:text-[20px] font-extrabold leading-tight">{x.title}</span>
                        <span className="block mt-0.5 text-[13px] text-[#6B6680] dark:text-slate-400">{[x.subtitle, `${x.questions} questions`, x.duration_minutes ? `about ${x.duration_minutes} minutes` : null].filter(Boolean).join(' · ')}</span>
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1.5 h-[42px] px-4 rounded-full bg-brand text-white text-[14px] font-bold">Take exam <ArrowRight size={16} /></span>
                </Link>
            ))}
        </section>
    );
};

export default ExamBanner;
