import React, { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { NavIcon } from './adminNav';

/** A grouped navigation list. One component draws the desktop sidebar (dark), the phone Menu drawer and the More page (light). */
export interface MenuLeaf { id: string; label: string; icon?: NavIcon; badge?: number | null }
export interface MenuGroup { id: string; label: string; icon?: NavIcon; items: MenuLeaf[]; badge?: number | null }

const Badge: React.FC<{ n?: number | null }> = ({ n }) => (n ? <span className="ml-auto min-w-[20px] h-5 px-1.5 rounded-full bg-[#F0533A] text-white text-[11px] font-bold inline-flex items-center justify-center">{n > 99 ? '99+' : n}</span> : null);

const NavMenu: React.FC<{
    groups: MenuGroup[];
    activeId: string;
    onSelect: (leaf: MenuLeaf) => void;
    variant?: 'dark' | 'light';
    ariaLabel?: string;
}> = ({ groups, activeId, onSelect, variant = 'light', ariaLabel = 'Menu' }) => {
    const groupOfActive = groups.find(g => g.items.some(i => i.id === activeId))?.id;
    const [open, setOpen] = useState<Record<string, boolean>>(() => (groupOfActive ? { [groupOfActive]: true } : {}));
    // the group of the page you are on is always open
    useEffect(() => { if (groupOfActive) setOpen(o => (o[groupOfActive] ? o : { ...o, [groupOfActive]: true })); }, [groupOfActive]);

    const dark = variant === 'dark';
    const base = 'press relative w-full flex items-center gap-3 px-3 min-h-[48px] rounded-[12px] text-[15px] text-left transition-colors border-0 cursor-pointer';
    const idle = dark ? 'bg-transparent text-[#B9B2CC] font-semibold hover:bg-night-2 hover:text-white' : 'bg-transparent text-ink dark:text-slate-100 font-semibold hover:bg-brand-soft dark:hover:bg-night-3';
    const on = dark ? 'bg-night-3 text-white font-extrabold' : 'bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300 font-extrabold';
    const accent = dark ? 'text-lime-200' : 'text-brand dark:text-violet-300';

    return (
        <nav aria-label={ariaLabel} className="flex flex-col gap-0.5">
            {groups.map(g => {
                const GroupIcon = g.icon;
                // a group with one item is just a direct link
                if (g.items.length === 1) {
                    const it = g.items[0];
                    const Icon = it.icon || GroupIcon;
                    const isOn = activeId === it.id;
                    return (
                        <button key={g.id} type="button" onClick={() => onSelect(it)} aria-current={isOn ? 'page' : undefined} className={`${base} ${isOn ? on : idle}`}>
                            {Icon && <Icon size={18} className={isOn ? accent : ''} />}
                            {it.label}
                            <Badge n={it.badge} />
                        </button>
                    );
                }
                const isOpen = !!open[g.id];
                const holdsActive = g.id === groupOfActive;
                return (
                    <div key={g.id}>
                        <button
                            type="button"
                            onClick={() => setOpen(o => ({ ...o, [g.id]: !o[g.id] }))}
                            aria-expanded={isOpen}
                            className={`${base} ${holdsActive ? (dark ? 'text-white font-extrabold' : 'text-brand dark:text-violet-300 font-extrabold') : idle}`}
                        >
                            {GroupIcon && <GroupIcon size={18} className={holdsActive ? accent : ''} />}
                            {g.label}
                            {!isOpen && <Badge n={g.badge} />}
                            <ChevronDown size={16} className={`${g.badge && !isOpen ? 'ml-2' : 'ml-auto'} shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                            <div className="flex flex-col gap-0.5 pb-1">
                                {g.items.map(it => {
                                    const isOn = activeId === it.id;
                                    return (
                                        <button key={it.id} type="button" onClick={() => onSelect(it)} aria-current={isOn ? 'page' : undefined} className={`${base} pl-11 min-h-[44px] text-[14px] ${isOn ? on : idle}`}>
                                            {it.label}
                                            <Badge n={it.badge} />
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                );
            })}
        </nav>
    );
};

export default NavMenu;
