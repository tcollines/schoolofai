import React from 'react';
import { ArrowRight, Plus } from 'lucide-react';

/** Small building blocks shared by the four role homes (same look as the Front desk screens). */
export interface HomeProps { go: (path: string) => void }

export const Tile: React.FC<{ label: string; value: React.ReactNode; hint?: string; onClick?: () => void }> = ({ label, value, hint, onClick }) => {
    const body = (
        <>
            <span className="block text-[26px] leading-none font-extrabold tracking-[-0.02em]">{value}</span>
            <span className="block mt-1.5 text-[13px] font-semibold text-[#6B6680] dark:text-slate-400">{label}</span>
            {hint && <span className="block mt-0.5 text-[12px] text-[#8A85A0] dark:text-slate-500">{hint}</span>}
        </>
    );
    const cls = 'text-left rounded-[18px] bg-white dark:bg-night-2 px-4 py-3.5 border-0 min-h-[44px]';
    return onClick
        ? <button type="button" onClick={onClick} className={`press ${cls} cursor-pointer text-ink dark:text-white`}>{body}</button>
        : <div className={`${cls} text-ink dark:text-white`}>{body}</div>;
};

export const TileGrid: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">{children}</div>
);

export const LinkCard: React.FC<{ title: string; sub: string; icon?: React.ReactNode; onClick: () => void }> = ({ title, sub, icon, onClick }) => (
    <button type="button" onClick={onClick} className="press w-full min-h-[64px] px-4 py-3 rounded-[18px] bg-white dark:bg-night-2 flex items-center gap-3 text-left border-0 cursor-pointer text-ink dark:text-white">
        {icon && <span className="shrink-0 w-11 h-11 rounded-[14px] bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300 inline-flex items-center justify-center">{icon}</span>}
        <span className="flex-1 min-w-0">
            <span className="block text-[16px] font-extrabold leading-tight">{title}</span>
            <span className="block text-[13px] leading-snug text-[#6B6680] dark:text-slate-400">{sub}</span>
        </span>
        <ArrowRight size={18} className="shrink-0 text-[#8A85A0]" />
    </button>
);

export const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <section className="mt-5">
        <h3 className="m-0 mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#6B6680] dark:text-slate-400">{title}</h3>
        {children}
    </section>
);

export const NewRequestButton: React.FC<HomeProps> = ({ go }) => (
    <button type="button" onClick={() => go('/workspace?tab=requests&rtab=new')} className="press w-full min-h-[52px] rounded-[16px] bg-brand text-white text-[16px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer">
        <Plus size={20} /> New request
    </button>
);

export const Notice: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p role="status" className="m-0 mt-3 text-sm text-amber-700 dark:text-amber-400">{children}</p>
);

/** One compact strip of numbers (the same canonical labels everywhere). Replaces rows of separate tiles. */
export const StatsStrip: React.FC<{ items: { label: string; value: React.ReactNode }[]; onClick?: () => void }> = ({ items, onClick }) => {
    const body = (
        <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
            {items.map(i => (
                <div key={i.label} className="text-center min-w-0">
                    <p className="m-0 text-[22px] leading-none font-extrabold tabular-nums">{i.value}</p>
                    <p className="m-0 mt-1 text-[10px] font-bold uppercase tracking-wide text-[#6B6680] dark:text-slate-400 leading-tight">{i.label}</p>
                </div>
            ))}
        </div>
    );
    const cls = 'w-full rounded-[18px] bg-white dark:bg-night-2 px-3 py-4 border-0 text-left';
    return onClick ? <button type="button" onClick={onClick} className={`press ${cls} cursor-pointer text-ink dark:text-white`}>{body}</button> : <div className={`${cls} text-ink dark:text-white`}>{body}</div>;
};

/** One row of request counts that opens the Requests tab (replaces repeated tiles and badges). */
export const RequestsRow: React.FC<{ items: { label: string; value: number; to: string }[]; go: (path: string) => void }> = ({ items, go }) => (
    <div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
        {items.map(i => (
            <button key={i.label} type="button" onClick={() => go(i.to)} className="press min-h-[72px] rounded-[18px] bg-white dark:bg-night-2 px-3 py-3 border-0 cursor-pointer text-center text-ink dark:text-white">
                <span className="block text-[26px] leading-none font-extrabold tabular-nums">{i.value}</span>
                <span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">{i.label}</span>
            </button>
        ))}
    </div>
);
