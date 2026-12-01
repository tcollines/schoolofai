import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Shared building blocks for clean, uncongested screens. Nothing here changes data; it only decides how much is shown at first.
 *  - RecordRow:   one record as a short row (title, one line, a status chip, one key number, one main action).
 *                 Everything else sits behind "View more" (DetailGrid inside).
 *  - Collapsible: a titled section that shows a one-line summary and opens on tap. Use it so a page needs about two screens at most
 *                 while every number is still one tap away.
 *  - DetailGrid:  label and value pairs for the "View more" part.
 */

export const DetailGrid: React.FC<{ items: { label: string; value: React.ReactNode }[]; cols?: 1 | 2 }> = ({ items, cols = 2 }) => (
    <dl className={`m-0 grid gap-x-4 gap-y-2 ${cols === 2 ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {items.filter(i => i.value !== null && i.value !== undefined && i.value !== '').map(i => (
            <div key={i.label} className="min-w-0">
                <dt className="text-[11px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">{i.label}</dt>
                <dd className="m-0 text-sm font-semibold break-words text-ink dark:text-slate-100">{i.value}</dd>
            </div>
        ))}
    </dl>
);

export interface RecordRowProps {
    title: React.ReactNode;
    /** One short line under the title */
    sub?: React.ReactNode;
    /** A small status chip next to the title */
    chip?: React.ReactNode;
    /** The one key number or value shown on the right */
    value?: React.ReactNode;
    valueLabel?: string;
    /** The one main action (a button or link) */
    action?: React.ReactNode;
    /** The "View more" details. When missing, no toggle is shown. */
    more?: React.ReactNode;
    /** Open on first render */
    defaultOpen?: boolean;
    /** Controlled mode: the parent decides whether it is open (for example to load details when it opens) */
    open?: boolean;
    onToggle?: (open: boolean) => void;
    className?: string;
    id?: string;
}

export const RecordRow: React.FC<RecordRowProps> = ({ title, sub, chip, value, valueLabel, action, more, defaultOpen = false, open: openProp, onToggle, className = '', ...rest }) => {
    const [openState, setOpenState] = useState(defaultOpen);
    const open = openProp !== undefined ? openProp : openState;
    const setOpen = (fn: (o: boolean) => boolean) => {
        const next = fn(open);
        if (openProp === undefined) setOpenState(next);
        onToggle?.(next);
    };
    return (
        <div id={rest.id} className={`rounded-[18px] border border-stone-100 dark:border-slate-800 bg-white dark:bg-night-2 ${className}`}>
            <div className="flex items-center gap-3 p-3.5">
                <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 min-w-0">
                        <p className="m-0 text-base font-extrabold truncate text-ink dark:text-slate-100">{title}</p>
                        {chip}
                    </div>
                    {sub && <p className="m-0 mt-0.5 text-sm text-stone-500 dark:text-slate-400 truncate">{sub}</p>}
                </div>
                {value !== undefined && value !== null && (
                    <div className="text-right shrink-0">
                        <p className="m-0 text-lg font-extrabold leading-none text-ink dark:text-slate-100">{value}</p>
                        {valueLabel && <p className="m-0 mt-1 text-[10px] font-bold uppercase tracking-wide text-stone-500 dark:text-slate-400">{valueLabel}</p>}
                    </div>
                )}
                {action && <div className="shrink-0">{action}</div>}
            </div>
            {more && (
                <>
                    <button
                        type="button"
                        onClick={() => setOpen(o => !o)}
                        aria-expanded={open}
                        className="w-full min-h-[44px] border-t border-stone-100 dark:border-slate-800 px-3.5 text-sm font-bold text-brand inline-flex items-center justify-center gap-1"
                    >
                        {open ? 'View less' : 'View more'} <ChevronDown size={16} className={open ? 'rotate-180' : ''} />
                    </button>
                    {open && <div className="px-3.5 pb-3.5 pt-2 border-t border-stone-100 dark:border-slate-800">{more}</div>}
                </>
            )}
        </div>
    );
};

export const Collapsible: React.FC<{ title: string; summary?: React.ReactNode; defaultOpen?: boolean; children: React.ReactNode; className?: string }> = ({ title, summary, defaultOpen = false, children, className = '' }) => {
    const [open, setOpen] = useState(defaultOpen);
    return (
        <section className={`rounded-[22px] border border-stone-100 dark:border-slate-800 bg-white dark:bg-night-2 ${className}`}>
            <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left">
                <span className="min-w-0">
                    <span className="block text-base font-extrabold text-ink dark:text-slate-100">{title}</span>
                    {summary && <span className="block text-sm text-stone-500 dark:text-slate-400 truncate">{summary}</span>}
                </span>
                <ChevronDown size={20} className={`shrink-0 text-stone-500 ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && <div className="px-4 pb-4">{children}</div>}
        </section>
    );
};
