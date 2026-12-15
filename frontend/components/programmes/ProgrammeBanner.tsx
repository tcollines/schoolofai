import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarDays, Maximize2, Sparkles, X } from 'lucide-react';
import { Programme, loadProgrammes, myProgrammeSlugs, programmeDates, programmePhase } from '../../src/lib/programmes';

/** Free programmes (Beyond Class and future ones) as compact cards with a poster that opens full size. */
const ProgrammeBanner: React.FC<{ featuredOnly?: boolean; className?: string }> = ({ featuredOnly = true, className = '' }) => {
    const [list, setList] = useState<Programme[]>([]);
    const [mine, setMine] = useState<string[]>([]);
    const [zoom, setZoom] = useState<Programme | null>(null);
    useEffect(() => {
        // A programme drops off the banner the day after it ends (Kampala time)
        loadProgrammes().then(l => setList(l.filter(x => (!featuredOnly || x.featured) && programmePhase(x) !== 'ended')));
        myProgrammeSlugs().then(setMine);
    }, [featuredOnly]);
    useEffect(() => {
        if (!zoom) return;
        const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setZoom(null); };
        window.addEventListener('keydown', k);
        return () => window.removeEventListener('keydown', k);
    }, [zoom]);
    if (list.length === 0) return null;
    return (
        <div className={`grid gap-3 ${className}`}>
            {list.map(p => {
                const phase = programmePhase(p);
                const joined = mine.includes(p.slug);
                return (
                    <div key={p.slug} className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#0A1A5C] via-[#0B3B6B] to-[#0F6B4C] text-white px-5 sm:px-7 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
                        <span aria-hidden="true" className="absolute -right-10 -top-14 w-[200px] h-[200px] rounded-full bg-[#FDB913]/10 pointer-events-none" />
                        {p.poster_url && (
                            <button type="button" onClick={() => setZoom(p)} aria-label={`View the ${p.short_title} poster full size`}
                                className="press relative shrink-0 self-start w-[108px] sm:w-[120px] rounded-[12px] overflow-hidden ring-1 ring-white/25 shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
                                <img src={p.poster_url} alt={`${p.short_title} poster`} className="w-full block" loading="lazy" />
                                <span className="absolute bottom-1 right-1 w-6 h-6 rounded-full bg-black/60 grid place-items-center"><Maximize2 size={12} /></span>
                            </button>
                        )}
                        <Link to={`/programmes/${p.slug}`} className="relative min-w-0 flex-1 text-white no-underline">
                            <p className="m-0 inline-flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.1em] uppercase text-[#FDB913]">
                                <Sparkles size={13} /> {phase === 'running' ? 'Happening now' : phase === 'ended' ? 'Watch the recordings' : 'New free programme'}
                            </p>
                            <p className="mt-1 mb-0 text-[20px] sm:text-[24px] font-extrabold leading-tight tracking-[-0.01em]">{p.short_title}: {p.tagline}</p>
                            <p className="mt-1.5 mb-0 text-[13px] text-white/85 inline-flex items-center gap-1.5"><CalendarDays size={14} /> {programmeDates(p)} · 100% online · certificate</p>
                        </Link>
                        <div className="relative shrink-0 flex sm:flex-col gap-2">
                            <Link to={`/programmes/${p.slug}`} className="press inline-flex items-center justify-center gap-2 h-[42px] px-4 rounded-full bg-[#FDB913] text-[#0A1A5C] text-[14px] font-extrabold no-underline">
                                {joined ? 'View' : p.registration_open ? 'Register free' : 'View'} <ArrowRight size={16} />
                            </Link>
                            {p.poster_url && <button type="button" onClick={() => setZoom(p)} className="h-[42px] px-4 rounded-full border border-white/40 text-white text-[14px] font-bold">Read poster</button>}
                        </div>
                    </div>
                );
            })}
            {zoom && zoom.poster_url && (
                <div className="fixed inset-0 z-[100] bg-black/85 flex items-start sm:items-center justify-center overflow-y-auto p-4" onClick={() => setZoom(null)} role="dialog" aria-label={`${zoom.short_title} poster`}>
                    <button type="button" onClick={() => setZoom(null)} aria-label="Close" className="fixed top-4 right-4 w-10 h-10 rounded-full bg-white text-black grid place-items-center z-10"><X size={20} /></button>
                    <div className="max-w-[520px] w-full" onClick={e => e.stopPropagation()}>
                        <img src={zoom.poster_url} alt={`${zoom.short_title} poster`} className="w-full rounded-[16px] block" />
                        <Link to={`/programmes/${zoom.slug}`} onClick={() => setZoom(null)} className="mt-3 flex items-center justify-center gap-2 h-12 rounded-full bg-[#FDB913] text-[#0A1A5C] font-extrabold no-underline">
                            {zoom.registration_open ? 'Register free' : 'Open page'} <ArrowRight size={16} />
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProgrammeBanner;
