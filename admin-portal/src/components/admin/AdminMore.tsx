import DashboardSwitcher from './DashboardSwitcher';
import React from 'react';
import { Globe, LogOut } from 'lucide-react';
import NavMenu, { type MenuLeaf } from './NavMenu';
import { ADMIN_NAV } from './adminNav';

/** Dashboard switcher, Student site and Sign out. Shown on the Menu page and at the bottom of the phone Menu. */
export const AccountSection: React.FC<{ onStudentSite: () => void; onSignOut: () => void; onAfter?: () => void }> = ({ onStudentSite, onSignOut, onAfter }) => (
    <section className="bg-white dark:bg-night-2 rounded-[22px] p-4">
        <h2 className="m-0 mb-2 text-[17px] font-extrabold">Your account</h2>
        <div className="flex flex-col">
            <DashboardSwitcher current="admin" variant="row" />
            <button onClick={() => { onAfter?.(); onStudentSite(); }} className="press min-h-[52px] flex items-center gap-3 text-left text-[15px] font-bold bg-transparent border-0 cursor-pointer text-inherit border-t border-[#F4F2F9] dark:border-night-3"><Globe size={19} className="text-brand dark:text-violet-300" />Student site</button>
            <button onClick={() => { onAfter?.(); onSignOut(); }} className="press min-h-[52px] flex items-center gap-3 text-left text-[15px] font-bold bg-transparent border-0 cursor-pointer text-[#A3321F] border-t border-[#F4F2F9] dark:border-night-3"><LogOut size={19} />Sign out</button>
        </div>
    </section>
);

/** The Menu page: the same grouped list as the sidebar and the phone Menu, then the account actions. */
const AdminMore: React.FC<{
    onSwitchDashboard?: () => void;
    onStudentSite: () => void;
    onSignOut: () => void;
    onNavigate: (leaf: MenuLeaf) => void;
    activeId?: string;
}> = ({ onStudentSite, onSignOut, onNavigate, activeId = '' }) => (
    <div className="flex flex-col gap-5 max-w-[640px]">
        <div>
            <h1 className="m-0 text-[26px] font-extrabold tracking-[-0.02em]">Menu</h1>
            <p className="m-0 mt-1 text-[14px] text-[#6B6680] dark:text-slate-400">Every page, in groups.</p>
        </div>
        <div className="bg-white dark:bg-night-2 rounded-[22px] p-2">
            <NavMenu groups={ADMIN_NAV} activeId={activeId} onSelect={onNavigate} variant="light" ariaLabel="All pages" />
        </div>
        <AccountSection onStudentSite={onStudentSite} onSignOut={onSignOut} />
    </div>
);

export default AdminMore;
