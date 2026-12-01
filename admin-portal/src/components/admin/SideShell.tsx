import React, { useState } from 'react';
import { LogOut, Menu } from 'lucide-react';
import AdminBottomNav, { BOTTOM_NAV_SPACE, type BottomNavItem } from './AdminBottomNav';
import DashboardSwitcher from './DashboardSwitcher';
import MenuDrawer from './MenuDrawer';
import NavMenu, { type MenuGroup, type MenuLeaf } from './NavMenu';
import type { DashboardId } from '../../lib/dashboards';

/**
 * The shell shared by the Front desk and the staff desks: a left SIDEBAR on a wide screen, and on a phone a bottom bar
 * (up to four main places plus Menu) where Menu opens the same grouped list. Pages are drawn inside it.
 */
const SideShell: React.FC<{
    title: string;
    switcherCurrent: DashboardId;
    groups: MenuGroup[];
    activeId: string;
    onSelect: (leaf: MenuLeaf) => void;
    /** Up to four items for the phone bottom bar (Menu is added after them) */
    bottomItems: BottomNavItem[];
    bottomActiveId: string;
    headerActions?: React.ReactNode;
    onSignOut?: () => void;
    menuBadge?: number | null;
    children: React.ReactNode;
}> = ({ title, switcherCurrent, groups, activeId, onSelect, bottomItems, bottomActiveId, headerActions, onSignOut, menuBadge, children }) => {
    const [menuOpen, setMenuOpen] = useState(false);
    const pick = (leaf: MenuLeaf) => { setMenuOpen(false); onSelect(leaf); };
    const items: BottomNavItem[] = [
        ...bottomItems.slice(0, 4),
        { id: 'menu', label: 'Menu', icon: <Menu size={22} />, onSelect: () => setMenuOpen(true), badge: menuBadge || null },
    ];
    const signOut = onSignOut && (
        <button type="button" onClick={onSignOut} className="press w-full min-h-[48px] px-3 rounded-[12px] flex items-center gap-3 text-[15px] font-bold bg-transparent border-0 cursor-pointer text-[#A3321F] dark:text-red-300 text-left"><LogOut size={18} />Sign out</button>
    );

    return (
        <div className="min-h-screen bg-panel dark:bg-night text-ink dark:text-slate-100 font-sans text-base">
            {/* Wide screens: the sidebar */}
            <aside aria-label={title} className="hidden lg:flex w-[240px] bg-night text-white flex-col fixed inset-y-0 left-0 z-50 overflow-y-auto">
                <div className="px-5 pt-6 pb-4 flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-[11px] bg-brand inline-flex items-center justify-center font-extrabold">W</span>
                    <span className="leading-tight">
                        <span className="block text-[14px] font-extrabold">{title}</span>
                        <span className="block text-[12px] text-[#B9B2CC]">School of AI</span>
                    </span>
                </div>
                <div className="flex-1 px-3 pb-4"><NavMenu groups={groups} activeId={activeId} onSelect={onSelect} variant="dark" ariaLabel={title} /></div>
                {onSignOut && <div className="mx-3 mb-4 pt-3 border-t border-night-3"><button type="button" onClick={onSignOut} className="press w-full min-h-[44px] px-3 rounded-[11px] flex items-center gap-3 text-[14px] font-semibold bg-transparent border-0 cursor-pointer text-[#B9B2CC] hover:bg-night-2 hover:text-white text-left"><LogOut size={16} />Sign out</button></div>}
            </aside>

            <div className="lg:ml-[240px] min-w-0">
                <header className="frost sticky top-0 z-30">
                    <div className="h-[64px] px-4 max-w-[900px] mx-auto flex items-center gap-3">
                        <h1 className="m-0 flex-1 min-w-0 text-xl font-extrabold tracking-[-0.01em] truncate">{title}</h1>
                        {headerActions}
                        <DashboardSwitcher current={switcherCurrent} variant="pill" />
                    </div>
                </header>
                <main className={`px-4 pt-3 max-w-[900px] mx-auto ${BOTTOM_NAV_SPACE}`}>{children}</main>
            </div>

            <AdminBottomNav items={items} activeId={bottomActiveId} ariaLabel={title} />
            <MenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} title={title}>
                <NavMenu groups={groups} activeId={activeId} onSelect={pick} variant="light" ariaLabel={title} />
                {signOut && <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800">{signOut}</div>}
            </MenuDrawer>
        </div>
    );
};

export default SideShell;
