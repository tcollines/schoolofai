import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

/** The phone Menu: a full-height panel that slides in from the left and holds the grouped list. Closes on Escape, on the dark area, or on the X. */
const MenuDrawer: React.FC<{ open: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ open, onClose, title, children }) => {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
    }, [open, onClose]);

    if (!open) return null;
    return createPortal(
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label={title}>
            <button type="button" aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-black/50 border-0 cursor-pointer" />
            <div className="absolute inset-y-0 left-0 w-[88%] max-w-[360px] bg-white dark:bg-night-2 text-ink dark:text-slate-100 shadow-2xl flex flex-col">
                <div className="h-[64px] shrink-0 px-4 flex items-center justify-between border-b border-stone-100 dark:border-slate-800">
                    <p className="m-0 text-lg font-extrabold">{title}</p>
                    <button type="button" onClick={onClose} aria-label="Close menu" className="press w-11 h-11 rounded-[12px] bg-panel dark:bg-night-3 inline-flex items-center justify-center border-0 cursor-pointer text-inherit"><X size={20} /></button>
                </div>
                <div className="flex-1 overflow-y-auto p-3 pb-8">{children}</div>
            </div>
        </div>,
        document.body,
    );
};

export default MenuDrawer;
