import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Sparkles } from 'lucide-react';
import { Programme, loadProgrammes, myProgrammeSlugs, programmeDates, programmePhase } from '../../src/lib/programmes';

/** Free programmes (Beyond Class and future ones) as compact cards. Renders nothing when there are none. */
const ProgrammeBanner: React.FC<{ featuredOnly?: boolean; className?: string }> = ({ featuredOnly = true, className = '' }) => {
    const [list, setList] = useState<Programme[]>([]);
    const [mine, setMine] = useState<string[]>([]);
    useEffect(() => {
        loadProgrammes().then(l => setList(featuredOnly ? l.filter(x => x.featured) : l));
        myProgrammeSlugs().then(setMine);
    }, [featuredOnly]);
    if (list.length === 0) return null;
    return (
        <div className={`grid gap-3 ${className}`}>
            {list.map(p => {
                const phase = programmePhase(p);
                const joined = mine.includes(p.slug);
                return (
                    <Link key={p.slug} to={`/programmes/${p.slug}`} className="press group relative overflow-hidden rounded-[24px] bg-gradient-to-r from-brand to-violet-500 text-white px-5 sm:px-7 py-5 flex items-center gap-4 no-underline">
                        <span aria-hidden="true" className="absolute -right-10 -top-14 w-[200px] h-[200px] rounded-full bg-white/10" />
                        <div className="relative min-w-0 flex-1">
                            <p className="m-0 inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#E4DAFF]">
                                <Sparkles size={13} /> {phase === 'running' ? 'Happening now' : phase === 'ended' ? 'Watch the recordings' : 'New free programme'}
                            </p>
                            <p className="mt-1 mb-0 text-[20px] sm:text-[24px] font-extrabold leading-tight tracking-[-0.01em]">{p.short_title}: {p.tagline}</p>
                            <p className="mt-1.5 mb-0 text-[13px] text-[#E4DAFF] inline-flex items-center gap-1.5"><CalendarDays size={14} /> {programmeDates(p)} · 100% online · certificate</p>
                        </div>
                        <span className="relative shrink-0 inline-flex items-center gap-2 h-[42px] px-4 rounded-full bg-white text-brand text-[14px] font-bold">
                            {joined ? 'View' : p.registration_open ? 'Register free' : 'View'} <ArrowRight size={16} />
                        </span>
                    </Link>
                );
            })}
        </div>
    );
};

export default ProgrammeBanner;
