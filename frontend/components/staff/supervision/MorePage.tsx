import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, ChevronRight, ListFilter, LogOut, RefreshCw, UserCog, UserPlus, Users } from 'lucide-react';
import DashboardSwitcher from '../../ui/DashboardSwitcher';
import { CARD, MUTED, ThemeButton } from '../../learn/learnUi';

const ROW = 'flex items-center gap-3 w-full min-h-[56px] px-4 py-3 text-left text-[15px] font-semibold hover:bg-stone-50 dark:hover:bg-slate-800/50 no-underline text-inherit';

/** Menu (phones): every page of Agent Supervision, plus the less-used things, as big tappable rows. */
const MorePage: React.FC<{
    loading: boolean;
    onRefresh: () => void;
    onSignOut: () => void;
}> = ({ loading, onRefresh, onSignOut }) => (
    <div className="space-y-4 max-w-xl">
        <h1 className="font-serif text-2xl font-bold">Menu</h1>
        <div className={`${CARD} rounded-2xl overflow-hidden divide-y divide-stone-100 dark:divide-slate-800`}>
            <Link to="/supervision" className={ROW}>
                <Users size={22} className="text-indigo-600 shrink-0" />
                <span className="flex-1">Agents<span className={`block text-xs font-normal ${MUTED}`}>Numbers, agents, links and students</span></span>
                <ChevronRight size={18} className="text-stone-400" />
            </Link>
            <Link to="/supervision/register-for" className={ROW}>
                <UserCog size={22} className="text-indigo-600 shrink-0" />
                <span className="flex-1">Register for an agent<span className={`block text-xs font-normal ${MUTED}`}>For agents without a smartphone: register people or scan their paper forms</span></span>
                <ChevronRight size={18} className="text-stone-400" />
            </Link>
            <Link to="/supervision/create-agent" className={ROW}>
                <UserPlus size={22} className="text-indigo-600 shrink-0" />
                <span className="flex-1">Add agent<span className={`block text-xs font-normal ${MUTED}`}>Make a student an agent, or add a field agent</span></span>
                <ChevronRight size={18} className="text-stone-400" />
            </Link>
            <Link to="/supervision/registrations" className={ROW}>
                <ListFilter size={22} className="text-indigo-600 shrink-0" />
                <span className="flex-1">Registrations<span className={`block text-xs font-normal ${MUTED}`}>Everyone the agents registered</span></span>
                <ChevronRight size={18} className="text-stone-400" />
            </Link>
            <Link to="/supervision/week" className={ROW}>
                <CalendarDays size={22} className="text-indigo-600 shrink-0" />
                <span className="flex-1">My week<span className={`block text-xs font-normal ${MUTED}`}>Your personal timetable</span></span>
                <ChevronRight size={18} className="text-stone-400" />
            </Link>
            {/* Shows only when the person has more than one dashboard */}
            <div className="empty:hidden px-1"><DashboardSwitcher current="supervision" variant="row" className="!min-h-[56px] !px-3" /></div>
            <button type="button" onClick={onRefresh} className={ROW}>
                <RefreshCw size={22} className={`text-emerald-600 shrink-0 ${loading ? 'animate-spin' : ''}`} />
                <span className="flex-1">Refresh data<span className={`block text-xs font-normal ${MUTED}`}>Load the latest numbers</span></span>
            </button>
            <div className={ROW}>
                <span className="flex-1">Light or dark mode</span>
                <ThemeButton />
            </div>
            <button type="button" onClick={onSignOut} className={`${ROW} text-red-700 dark:text-red-400`}>
                <LogOut size={22} className="shrink-0" />
                <span className="flex-1">Sign out</span>
            </button>
        </div>
    </div>
);

export default MorePage;
