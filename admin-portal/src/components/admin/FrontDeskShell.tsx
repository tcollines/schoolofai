import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, ClipboardCheck, ClipboardList, FileText, GraduationCap, Home, MessageCircle, Phone, RefreshCw, UserPlus, Users } from 'lucide-react';
import SideShell from './SideShell';
import type { MenuGroup, MenuLeaf } from './NavMenu';
import { useDeskStats, useFrontDeskData } from './frontDeskData';
import FrontDeskToday from './FrontDeskToday';
import FrontDeskRegister from './FrontDeskRegister';
import FrontDeskClass from './FrontDeskClass';
import FrontDeskCalls from './FrontDeskCalls';
import FrontDeskMore from './FrontDeskMore';
import type { Prefill } from './FrontDeskWalkIn';

type Tab = 'today' | 'register' | 'class' | 'calls' | 'more';
const TAB_IDS: Tab[] = ['today', 'register', 'class', 'calls', 'more'];

/** Every Front desk destination in one grouped list. Each item is a tab (and a sub page of it), so every old address still works. */
interface DeskLeaf extends MenuLeaf { tab: Tab; sub?: string }
const LEAVES: DeskLeaf[] = [
    { id: 'today', label: 'Today', icon: Home, tab: 'today' },
    { id: 'register-study', label: 'Register to study', icon: UserPlus, tab: 'register', sub: 'study' },
    { id: 'register-consult', label: 'Just consulting', icon: MessageCircle, tab: 'register', sub: 'consult' },
    { id: 'register-paper', label: 'Paper forms', icon: FileText, tab: 'register', sub: 'paper' },
    { id: 'visitors', label: 'Visitors', icon: ClipboardList, tab: 'more', sub: 'visitors' },
    { id: 'calls', label: 'Calls', icon: Phone, tab: 'calls' },
    { id: 'class-attendance', label: 'Attendance', icon: ClipboardCheck, tab: 'class', sub: 'attendance' },
    { id: 'class-exams', label: 'Exams', icon: FileText, tab: 'class', sub: 'exams' },
    { id: 'class-graduation', label: 'Graduation', icon: GraduationCap, tab: 'class', sub: 'graduation' },
    { id: 'records-enrolments', label: 'Enrolments', icon: Users, tab: 'more', sub: 'enrolments' },
    { id: 'records-courses', label: 'Courses', icon: BookOpen, tab: 'more', sub: 'courses' },
];
const leaf = (id: string) => LEAVES.find(l => l.id === id) as DeskLeaf;
const GROUPS: MenuGroup[] = [
    { id: 'today', label: 'Today', icon: Home, items: [leaf('today')] },
    { id: 'people', label: 'People', icon: UserPlus, items: [leaf('register-study'), leaf('register-consult'), leaf('register-paper'), leaf('visitors')] },
    { id: 'calls', label: 'Calls', icon: Phone, items: [leaf('calls')] },
    { id: 'class', label: 'Class', icon: ClipboardCheck, items: [leaf('class-attendance'), leaf('class-exams'), leaf('class-graduation')] },
    { id: 'records', label: 'Records', icon: BookOpen, items: [leaf('records-enrolments'), leaf('records-courses')] },
];

/** Old tab names still work: links and bookmarks from before the courses update land in the right place. */
const ALIASES: Record<string, { tab: Tab; sub?: string }> = {
    walkin: { tab: 'register' }, attendance: { tab: 'class' }, paper: { tab: 'register', sub: 'paper' },
};

/** The menu item that is open for a tab and its sub page. */
const activeLeafOf = (tab: Tab, sub: string | null): string => {
    const found = LEAVES.find(l => l.tab === tab && l.sub === sub);
    if (found) return found.id;
    if (tab === 'register') return 'register-study';
    if (tab === 'class') return 'class-attendance';
    if (tab === 'more') return 'visitors';
    return tab;
};
const bottomOf = (leafId: string): string => {
    if (leafId === 'today') return 'today';
    if (leafId.startsWith('register-') || leafId === 'visitors') return 'register';
    if (leafId === 'calls') return 'calls';
    if (leafId.startsWith('class-')) return 'class';
    return 'menu';
};

/** The Front desk dashboard: a simple phone-first screen for the person who runs HQ.
 *  Sidebar on a wide screen; on a phone a bottom bar with a Menu that lists every page. It shares its data and numbers with the Learning hub's HQ attendance tab, so the numbers equal the admin ones. */
const FrontDeskShell: React.FC<{
    firstName?: string;
    onAdminDashboard?: () => void;
    onChooseDashboard?: () => void;
    onSignOut: () => void;
}> = ({ firstName, onSignOut }) => {
    const [params, setParams] = useSearchParams();
    const rawTab = params.get('tab') || '';
    const alias = ALIASES[rawTab];
    const tab: Tab = alias ? alias.tab : (TAB_IDS as string[]).includes(rawTab) ? (rawTab as Tab) : 'today';
    const sub = params.get('sub') || alias?.sub || null;
    // An old link like ?tab=paper means Register, Paper forms
    const [prefill, setPrefill] = useState<Prefill | null>(null);

    const data = useFrontDeskData();
    const stats = useDeskStats(data);

    const go = (id: Tab, extra?: Record<string, string>) => {
        const next = new URLSearchParams();
        next.set('tab', id);
        Object.entries(extra || {}).forEach(([k, v]) => next.set(k, v));
        setParams(next, { replace: true });
        window.scrollTo({ top: 0 });
    };

    const hour = new Date(Date.now() + 3 * 3600 * 1000).getUTCHours();
    const greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    const registerFrom = (p: Prefill) => { setPrefill(p); go('register'); };

    const activeId = activeLeafOf(tab, sub);
    const select = (l: MenuLeaf) => { const d = l as DeskLeaf; go(d.tab, d.sub ? { sub: d.sub } : undefined); };
    const bottomItems = [
        { id: 'today', label: 'Today', icon: <Home size={22} />, onSelect: () => go('today') },
        { id: 'register', label: 'Register', icon: <UserPlus size={22} />, onSelect: () => go('register', { sub: 'study' }) },
        { id: 'class', label: 'Class', icon: <ClipboardCheck size={22} />, onSelect: () => go('class', { sub: 'attendance' }) },
        { id: 'calls', label: 'Calls', icon: <Phone size={22} />, onSelect: () => go('calls') },
    ];

    return (
        <SideShell
            title="Front desk"
            switcherCurrent="frontdesk"
            groups={GROUPS}
            activeId={activeId}
            onSelect={select}
            bottomItems={bottomItems}
            bottomActiveId={bottomOf(activeId)}
            onSignOut={onSignOut}
            headerActions={<button onClick={() => void data.reload()} aria-label="Refresh" className="press w-11 h-11 rounded-[12px] bg-white dark:bg-night-2 inline-flex items-center justify-center border-0 cursor-pointer text-inherit"><RefreshCw size={17} className={data.loading ? 'animate-spin' : ''} /></button>}
        >
            {data.notice && <p role="status" className="m-0 mb-3 text-sm text-amber-700 dark:text-amber-400">{data.notice}</p>}

            {tab === 'today' && (
                <>
                    <div className="mb-3">
                        <h2 className="m-0 text-2xl font-extrabold tracking-[-0.02em]">{greet}{firstName ? `, ${firstName}` : ''}</h2>
                        <p className="m-0 mt-1 text-base text-stone-500 dark:text-slate-400">Here is your day at HQ.</p>
                    </div>
                    <FrontDeskToday
                        stats={stats}
                        loading={data.loading}
                        onWalkIn={() => go('register')}
                        onCalls={() => go('calls')}
                        onPaperForms={() => go('register', { sub: 'paper' })}
                        onVisitors={() => go('more', { sub: 'visitors' })}
                        onGraduation={() => go('class', { sub: 'graduation' })}
                        onLogCall={(key, name) => go('calls', { open: key, q: name })}
                    />
                </>
            )}
            {tab === 'register' && <FrontDeskRegister data={data} prefill={prefill} onClass={() => go('class')} defaultSub={alias?.sub as 'paper' | undefined} showTabs={false} />}
            {tab === 'class' && <FrontDeskClass data={data} showTabs={false} />}
            {tab === 'calls' && <FrontDeskCalls data={data} />}
            {tab === 'more' && <FrontDeskMore data={data} onRegister={registerFrom} menuless />}
        </SideShell>
    );
};

export default FrontDeskShell;
