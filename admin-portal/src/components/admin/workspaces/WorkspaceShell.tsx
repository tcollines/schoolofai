import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BarChart3, ConciergeBell, Home, LayoutGrid, Mail, Send, Users, Wallet, BookOpen, Handshake } from 'lucide-react';
import AdminBottomNav, { BOTTOM_NAV_SPACE } from '../AdminBottomNav';
import DashboardSwitcher from '../DashboardSwitcher';
import RequisitionsHub from '../requisitions/RequisitionsHub';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { WORKSPACE_INFO, useWorkspaceRole, type WorkspaceRole } from '../../../lib/workspace';
import WorkspaceHome from './WorkspaceHome';
import MarketingAgents from './marketing/MarketingAgents';
import { LinkCard } from './WorkspaceUi';

type Tab = 'home' | 'agents' | 'requests' | 'tools';
const TABS: Tab[] = ['home', 'agents', 'requests', 'tools'];

const TOOLS: Record<WorkspaceRole, { title: string; sub: string; path: string; icon: React.ReactNode }[]> = {
    finance: [
        { title: 'Front desk', sub: 'Walk-ins, calls and attendance', path: '/desk', icon: <ConciergeBell size={22} /> },
        { title: 'Wallet and payments', sub: 'Money in and out', path: '/wallet', icon: <Wallet size={22} /> },
        { title: 'People', sub: 'Everyone registered', path: '/people', icon: <Users size={22} /> },
        { title: 'Enrolments', sub: 'Who joined which course', path: '/enrollments', icon: <BookOpen size={22} /> },
        { title: 'Everything else', sub: 'The full admin menu', path: '/more', icon: <LayoutGrid size={22} /> },
    ],
    ceo: [
        { title: 'Analytics', sub: 'Traffic and sign-ups', path: '/analytics', icon: <BarChart3 size={22} /> },
        { title: 'People', sub: 'Everyone registered', path: '/people', icon: <Users size={22} /> },
        { title: 'Learning', sub: 'Courses, classes and exams', path: '/learning', icon: <BookOpen size={22} /> },
        { title: 'Team', sub: 'Staff and agents', path: '/team', icon: <Handshake size={22} /> },
        { title: 'Wallet and payments', sub: 'Money in and out', path: '/wallet', icon: <Wallet size={22} /> },
        { title: 'Everything else', sub: 'The full admin menu', path: '/more', icon: <LayoutGrid size={22} /> },
    ],
    coo: [
        { title: 'Today', sub: 'What needs doing now', path: '/today', icon: <Home size={22} /> },
        { title: 'People', sub: 'Everyone registered', path: '/people', icon: <Users size={22} /> },
        { title: 'Learning', sub: 'Courses, classes and exams', path: '/learning', icon: <BookOpen size={22} /> },
        { title: 'Agents', sub: 'How each agent is doing, add agents, links', path: '/workspace?tab=agents', icon: <Users size={22} /> },
        { title: 'Team', sub: 'Staff and agents', path: '/team', icon: <Handshake size={22} /> },
        { title: 'Front desk', sub: 'Walk-ins, calls and attendance', path: '/desk', icon: <ConciergeBell size={22} /> },
        { title: 'Analytics', sub: 'Traffic and sign-ups', path: '/analytics', icon: <BarChart3 size={22} /> },
        { title: 'Everything else', sub: 'The full admin menu', path: '/more', icon: <LayoutGrid size={22} /> },
    ],
    marketing: [
        { title: 'Agents', sub: 'How each agent is doing, add agents, links', path: '/workspace?tab=agents', icon: <Users size={22} /> },
        { title: 'Who to call', sub: 'Signed up but not started', path: '/workspace?tab=agents&atab=followup', icon: <Handshake size={22} /> },
        { title: 'Analytics', sub: 'Traffic and sign-ups', path: '/analytics', icon: <BarChart3 size={22} /> },
        { title: 'Mails', sub: 'Emails sent to students', path: '/mails', icon: <Mail size={22} /> },
        { title: 'People', sub: 'Everyone registered', path: '/people', icon: <Users size={22} /> },
        { title: 'Everything else', sub: 'The full admin menu', path: '/more', icon: <LayoutGrid size={22} /> },
    ],
};

/** The role desk (CEO, COO, Marketing, Finance): a light phone-first screen with Home, Requests and Tools.
 *  Mounted at the admin route /workspace. It shows the desk of the signed-in person. */
const WorkspaceShell: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const { role, loading } = useWorkspaceRole();
    const { counts } = useRequisitionCounts();

    const raw = params.get('tab') || '';
    const parsed: Tab = (TABS as string[]).includes(raw) ? (raw as Tab) : 'home';
    // The Agents tab belongs to the Marketing desk only
    const tab: Tab = parsed === 'agents' && role !== 'marketing' && role !== 'coo' ?'home' : parsed;

    const go = (path: string) => { navigate(path); window.scrollTo({ top: 0 }); };
    const setTab = (t: Tab) => {
        const next = new URLSearchParams();
        next.set('tab', t);
        setParams(next, { replace: true });
        window.scrollTo({ top: 0 });
    };

    const needsMe = role === 'finance' ? counts.to_review + counts.to_pay : role === 'ceo' ? counts.to_approve : 0;
    const items = [
        { id: 'home', label: 'Home', icon: <Home size={22} />, onSelect: () => setTab('home') },
        ...((role === 'marketing' || role === 'coo') ? [{ id: 'agents', label: 'Agents', icon: <Users size={22} />, onSelect: () => setTab('agents') }] : []),
        { id: 'requests', label: 'Requests', icon: <Send size={22} />, onSelect: () => setTab('requests'), badge: needsMe || null },
        { id: 'tools', label: 'Tools', icon: <LayoutGrid size={22} />, onSelect: () => setTab('tools') },
    ];

    const title = role ? WORKSPACE_INFO[role].title : 'My desk';

    return (
        <div className="min-h-screen bg-panel dark:bg-night text-ink dark:text-slate-100 font-sans text-base">
            <header className="frost sticky top-0 z-30">
                <div className="h-[64px] px-4 max-w-[760px] mx-auto flex items-center gap-3">
                    <h1 className="m-0 flex-1 min-w-0 text-xl font-extrabold tracking-[-0.01em] truncate">{title}</h1>
                    <DashboardSwitcher current="workspace" variant="pill" />
                </div>
                <nav aria-label={title} className="hidden lg:flex gap-2 px-4 pb-2 max-w-[760px] mx-auto">
                    {items.map(t => (
                        <button key={t.id} onClick={t.onSelect} aria-current={tab === t.id ? 'page' : undefined}
                            className={`min-h-[44px] px-4 rounded-[12px] text-sm font-bold border ${tab === t.id ? 'bg-brand text-white border-violet-600' : 'bg-white dark:bg-night-2 border-stone-200 dark:border-slate-700'}`}>
                            {t.label}{t.badge ? ` (${t.badge})` : ''}
                        </button>
                    ))}
                </nav>
            </header>

            <main className={`px-4 pt-3 max-w-[760px] mx-auto ${BOTTOM_NAV_SPACE}`}>
                {!role ? (
                    <div className="rounded-[18px] bg-white dark:bg-night-2 p-5">
                        {loading
                            ? <p className="m-0 text-base text-[#6B6680] dark:text-slate-400">Loading your desk...</p>
                            : (
                                <>
                                    <p className="m-0 text-base">No desk has been set up for your account yet. Ask the COO.</p>
                                    <div className="mt-3"><LinkCard title="Go to the admin console" sub="Everything you can already open" onClick={() => go('/today')} /></div>
                                </>
                            )}
                    </div>
                ) : (
                    <>
                        {tab === 'home' && <WorkspaceHome role={role} go={go} />}
                        {tab === 'agents' && <MarketingAgents />}
                        {tab === 'requests' && <RequisitionsHub initialTab={params.get('rtab') || undefined} />}
                        {tab === 'tools' && (
                            <div className="flex flex-col gap-2">
                                {TOOLS[role].map(t => <LinkCard key={t.path} title={t.title} sub={t.sub} icon={t.icon} onClick={() => go(t.path)} />)}
                            </div>
                        )}
                    </>
                )}
            </main>

            {role && <AdminBottomNav items={items} activeId={tab} ariaLabel={title} />}
        </div>
    );
};

export default WorkspaceShell;
