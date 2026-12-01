import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, GraduationCap, PhoneCall, UserPlus } from 'lucide-react';
import { DeskStats } from './frontDeskData';

const card = 'bg-white dark:bg-night-2 rounded-[22px]';

/** The four numbers for today. They come from the shared people model, so they equal the admin numbers. */
export const FrontDeskTiles: React.FC<{ stats: DeskStats }> = ({ stats }) => {
    const tiles = [
        { label: 'Called today', value: stats.calledToday, note: `${stats.reachedToday} reached` },
        { label: 'Call backs due', value: stats.callBacksDue, note: 'follow-up date has come' },
        { label: 'Walk-ins today', value: stats.walkInsToday, note: 'registered at HQ' },
        { label: 'At HQ today', value: stats.atHqToday, note: 'marked present' },
    ];
    return (
        <div className="grid grid-cols-2 gap-3">
            {tiles.map(t => (
                <div key={t.label} className={`${card} p-4 min-h-[96px] border border-stone-100 dark:border-slate-800`}>
                    <p className="m-0 text-sm font-bold text-stone-500 dark:text-slate-400">{t.label}</p>
                    <p className="m-0 mt-1 text-4xl font-extrabold tabular-nums">{t.value}</p>
                    <p className="m-0 mt-0.5 text-xs text-stone-500 dark:text-slate-400">{t.note}</p>
                </div>
            ))}
        </div>
    );
};

/** One count that opens the real list. Replaces the preview rows that used to repeat the Calls and Visitors lists here. */
const CountTile: React.FC<{ label: string; value: number | string; note: string; tone?: string; onClick: () => void; icon?: React.ReactNode }> = ({ label, value, note, tone = '', onClick, icon }) => (
    <button onClick={onClick} className={`${card} p-4 text-left min-h-[96px] border border-stone-100 dark:border-slate-800 cursor-pointer text-inherit`}>
        <p className="m-0 text-sm font-bold text-stone-500 dark:text-slate-400 inline-flex items-center gap-1">{icon}{label}</p>
        <p className={`m-0 mt-1 text-4xl font-extrabold tabular-nums ${tone}`}>{value}</p>
        <p className="m-0 mt-0.5 text-xs text-stone-500 dark:text-slate-400">{note}</p>
    </button>
);

/**
 * The Today view of the Front desk: the four numbers, three big actions, and one count for each list that needs attention.
 * Each count opens the real list (Calls or Visitors), so nothing is repeated here.
 */
const FrontDeskToday: React.FC<{
    stats: DeskStats;
    loading: boolean;
    onWalkIn: () => void;
    onCalls: () => void;
    /** Opens the screen for entering registrations taken on paper forms. */
    onPaperForms: () => void;
    /** Opens the list of visitors who only came to ask. */
    onVisitors: () => void;
    /** Opens the graduation screen. */
    onGraduation: () => void;
    /** Kept for the shell: the call list opens the log-call panel itself. */
    onLogCall?: (key: string, name: string) => void;
}> = ({ stats, loading, onWalkIn, onCalls, onPaperForms, onVisitors, onGraduation }) => (
    <div className="space-y-4">
        <FrontDeskTiles stats={stats} />

        <div className="grid grid-cols-1 gap-3">
            <button onClick={onWalkIn} className="min-h-[64px] rounded-[16px] bg-brand text-white text-lg font-extrabold inline-flex items-center justify-center gap-2"><UserPlus size={22} /> Register a walk-in</button>
            <button onClick={onPaperForms} className="min-h-[64px] rounded-[16px] bg-white dark:bg-night-2 border-2 border-emerald-600 text-emerald-700 dark:text-emerald-400 text-lg font-extrabold inline-flex items-center justify-center gap-2"><FileText size={22} /> Enter paper forms</button>
            <button onClick={onCalls} className="min-h-[64px] rounded-[16px] bg-white dark:bg-night-2 border-2 border-violet-600 text-violet-700 dark:text-violet-300 text-lg font-extrabold inline-flex items-center justify-center gap-2"><PhoneCall size={22} /> Make calls</button>
        </div>

        <div className="grid grid-cols-2 gap-3">
            <CountTile label="Needs a call" value={loading ? '...' : stats.metrics.notCalledYet} note="no email, not called yet" onClick={onCalls} />
            <CountTile label="Follow-ups due" value={stats.followUpsDue.length} note="visitors to call back" onClick={onVisitors} />
            <CountTile label="Visitors today" value={stats.visitorsToday} note="came to ask" onClick={onVisitors} />
            <CountTile label="Ready to graduate" value={stats.readyToGraduate} note="exam and lessons done" tone="text-emerald-600" onClick={onGraduation} icon={<GraduationCap size={14} />} />
        </div>

        <section className={`${card} p-4 flex items-center justify-between gap-3`}>
            <div>
                <h2 className="m-0 text-lg font-extrabold">Converted this week</h2>
                <p className="m-0 mt-0.5 text-sm text-stone-500 dark:text-slate-400">Called or registered at HQ in the last 7 days, and now converted, online, or at HQ.</p>
            </div>
            <p className="m-0 text-4xl font-extrabold text-emerald-600 tabular-nums">{stats.convertedThisWeek}</p>
        </section>

        <Link to="/people" className="min-h-[52px] rounded-[14px] bg-transparent text-violet-700 dark:text-violet-300 text-base font-bold inline-flex items-center justify-center no-underline">See everyone</Link>
    </div>
);

export default FrontDeskToday;
