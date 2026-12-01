import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * One way to page every long list or table in the admin console.
 *   const paged = usePaged(rows);           // always 10 rows a page
 *   paged.rows.map(...)                      // only the current page
 *   <Pagination paged={paged} />            // "1-10 of 614", Previous / Next, page number
 * The page goes back to 1 when the list changes (a new search or filter), and the view scrolls back to the top of the list
 * when the page changes, so it feels seamless on a phone.
 */
export interface Paged<T> {
    rows: T[];
    page: number;       // 1-based
    pages: number;
    size: number;
    total: number;
    from: number;       // first row number on this page (1-based), 0 when empty
    to: number;
    setPage: (p: number) => void;
    setSize: (n: number) => void;
    next: () => void;
    prev: () => void;
    /** Attach to the element at the top of the list so the view scrolls back to it when the page changes. */
    topRef: React.RefObject<HTMLDivElement>;
}

/** Every list is 10 rows a page, everywhere. People go to the next page; the page size is not a choice. */
export const PAGE_SIZE = 10;

/** `size` is only for a screen that is given its own page length on purpose (the Marketing desk uses 100); everyone else gets 10. */
export function usePaged<T>(items: T[], opts?: { size?: number; resetKey?: unknown }): Paged<T> {
    const size = opts?.size && opts.size > 0 ? opts.size : PAGE_SIZE;
    const [page, setPageState] = useState(1);
    const topRef = useRef<HTMLDivElement>(null);
    const total = items.length;
    const pages = Math.max(1, Math.ceil(total / size));

    // a new list (search, filter, refresh) starts again at page 1
    useEffect(() => { setPageState(1); }, [total, size, opts?.resetKey]);

    const safePage = Math.min(page, pages);
    const rows = useMemo(() => items.slice((safePage - 1) * size, safePage * size), [items, safePage, size]);

    const setPage = (p: number) => {
        const n = Math.min(Math.max(1, p), pages);
        setPageState(n);
        const el = topRef.current;
        if (el) {
            const top = el.getBoundingClientRect().top;
            if (top < 0 || top > window.innerHeight * 0.6) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
        }
    };

    return {
        rows, page: safePage, pages, size, total,
        from: total === 0 ? 0 : (safePage - 1) * size + 1,
        to: Math.min(total, safePage * size),
        setPage, setSize: () => { /* fixed at 10 rows a page */ },
        next: () => setPage(safePage + 1), prev: () => setPage(safePage - 1), topRef,
    };
}

/** The Previous / Next bar. Renders nothing when everything fits on one page of 10. */
export const Pagination: React.FC<{ paged: Paged<unknown>; className?: string }> = ({ paged, className = '' }) => {
    if (paged.pages <= 1) return null;
    const btn = 'inline-flex items-center justify-center gap-1 min-h-[48px] min-w-[104px] px-4 rounded-[14px] text-sm font-bold border transition-colors disabled:opacity-40 disabled:pointer-events-none';
    return (
        <nav aria-label="Pages" className={`mt-4 flex flex-col gap-3 ${className}`}>
            <div className="flex items-center justify-between gap-2">
                <button type="button" className={`${btn} bg-white dark:bg-night-2 border-stone-200 dark:border-slate-700 text-ink dark:text-slate-100`} onClick={paged.prev} disabled={paged.page <= 1} aria-label="Previous page">
                    <ChevronLeft size={18} /> Previous
                </button>
                <span className="text-sm font-semibold text-stone-600 dark:text-slate-300 text-center leading-tight">
                    Page {paged.page} of {paged.pages}
                    <span className="block text-xs font-normal text-stone-500 dark:text-slate-400">{paged.from}-{paged.to} of {paged.total}</span>
                </span>
                <button type="button" className={`${btn} bg-brand border-brand text-white`} onClick={paged.next} disabled={paged.page >= paged.pages} aria-label="Next page">
                    Next <ChevronRight size={18} />
                </button>
            </div>
        </nav>
    );
};

/**
 * A paged list in one tag, for places where hooks cannot be added in place (lists inside conditional screens):
 *   <PagedList items={rows} className="flex flex-col gap-3">{row => <Card key={row.id} ... />}</PagedList>
 */
export function PagedList<T>({ items, children, resetKey, className, size }: {
    items: T[]; children: (row: T) => React.ReactNode; resetKey?: unknown; className?: string; size?: number;
}) {
    const paged = usePaged(items, { resetKey, size });
    return (
        <div ref={paged.topRef} className={className}>
            {paged.rows.map(children)}
            <Pagination paged={paged} className="col-span-full" />
        </div>
    );
}

export default Pagination;
