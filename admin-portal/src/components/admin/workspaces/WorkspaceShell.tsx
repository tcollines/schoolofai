import React, { useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BarChart3, BookOpen, ClipboardList, UserCog, CalendarDays, ConciergeBell, FileSpreadsheet, GraduationCap, Handshake, Home, Mail, Send, TrendingUp, Users, Wallet } from 'lucide-react';
import SideShell from '../SideShell';
import type { MenuGroup, MenuLeaf } from '../NavMenu';
import RequisitionsHub from '../requisitions/RequisitionsHub';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { WORKSPACE_INFO, useWorkspaceRole, type WorkspaceRole } from '../../../lib/workspace';
import WorkspaceHome from './WorkspaceHome';
import MarketingAgents from './marketing/MarketingAgents';
import MarketingReports from './marketing/MarketingReports';
import OverviewReports from './marketing/OverviewReports';
import GrowthReport from './growth/GrowthReport';
import ExamsDesk from './exams/ExamsDesk';
import OutreachDeskReport from './outreach/OutreachDeskReport';
import SuperAgentDesk from './superagent/SuperAgentDesk';
import AgentPeople from './outreach/AgentPeople';
import WeeklyNumbersReport from './weekly/WeeklyNumbersReport';
import { LinkCard } from './WorkspaceUi';

type Tab = 'home' | 'agents' | 'reports' | 'growth' | 'exams' | 'requests' | 'outreach' | 'superagent' | 'agentpeople' | 'weekly';
const TABS: Tab[] = ['home', 'agents', 'reports', 'growth', 'exams', 'requests', 'outreach', 'superagent', 'agentpeople', 'weekly'];
type NavIcon = React.ComponentType<{ size?: number | string; className?: string }>;

/** The admin pages each desk goes to most. They live in the menu's "Go to" group (the old Tools tab is gone). */
const GO_TO: Record<WorkspaceRole, { title: string; path: string; icon: NavIcon }[]> = {
    finance: [
        { title: 'Front desk', path: '/desk', icon: ConciergeBell },
        { title: 'Wallet and ledger', path: '/wallet', icon: Wallet },
        { title: 'People', path: '/people', icon: Users },
        { title: 'Enrolments', path: '/enrollments', icon: BookOpen },
    ],
    ceo: [
        { title: 'Analytics', path: '/analytics', icon: BarChart3 },
        { title: 'People', path: '/people', icon: Users },
        { title: 'Learning', path: '/learning', icon: BookOpen },
        { title: 'Team', path: '/team', icon: Handshake },
        { title: 'Wallet and ledger', path: '/wallet', icon: Wallet },
    ],
    coo: [
        { title: 'Today', path: '/today', icon: Home },
        { title: 'People', path: '/people', icon: Users },
        { title: 'Learning', path: '/learning', icon: BookOpen },
        { title: 'Team', path: '/team', icon: Handshake },
        { title: 'Front desk', path: '/desk', icon: ConciergeBell },
        { title: 'Analytics', path: '/analytics', icon: BarChart3 },
    ],
    marketing: [
        { title: 'Analytics', path: '/analytics', icon: BarChart3 },
        { title: 'Mails', path: '/mails', icon: Mail },
        { title: 'People', path: '/people', icon: Users },
    ],
};

/** The role desk (CEO, COO, Marketing, Finance). Sidebar on a wide screen; on a phone a bottom bar and a Menu.
 *  Mounted at the admin route /workspace. It shows the desk of the signed-in person. */
const WorkspaceShell: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const navigate = useNavigate();
    const { role, loading } = useWorkspaceRole();
    const { counts } = useRequisitionCounts();

    const raw = params.get('tab') || '';
    // an old ?tab=tools address lands on Home
    const parsed: Tab = (TABS as string[]).includes(raw) ? (raw as Tab) : 'home';
    // The Agents page belongs to the Marketing and COO desks
    const seesGrowth = role === 'coo' || role === 'ceo' || role === 'marketing';
    const tab: Tab = parsed === 'weekly' ? (seesGrowth ? 'weekly' : 'home') : parsed === 'agentpeople' ? (seesGrowth ? 'agentpeople' : 'home') : parsed === 'superagent' ? (role === 'marketing' ? 'superagent' : 'home') : parsed === 'outreach' ? (seesGrowth ? 'outreach' : 'home') : parsed === 'growth' ? (seesGrowth ? 'growth' : 'home') : parsed === 'exams' ? (role === 'coo' ? 'exams' : 'home') : (parsed === 'agents' || parsed === 'reports') && role !== 'marketing' && role !== 'coo' ? 'home' : parsed;
    const rp = params.get('rp') || 'day';
    // The COO's Reports open on the whole-school overview; the by-agent reports are one tap away
    const rs = role === 'coo' && params.get('rs') !== 'agents' ? 'overview' : 'agents';
    const rtab = params.get('rtab') || '';
    const atab = params.get('atab') || '';

    const go = (path: string) => { navigate(path); window.scrollTo({ top: 0 }); };
    const goTab = (t: Tab, extra?: Record<string, string>) => {
        const next = new URLSearchParams();
        next.set('tab', t);
        Object.entries(extra || {}).forEach(([k, v]) => next.set(k, v));
        setParams(next, { replace: true });
        window.scrollTo({ top: 0 });
    };

    const needsMe = role === 'finance' ? counts.to_review + counts.to_pay : role === 'ceo' ? counts.to_approve : 0;

    const groups = useMemo<MenuGroup[]>(() => {
        if (!role) return [];
        const req: MenuLeaf[] = [
            { id: 'req-new', label: 'New request' },
            { id: 'req-mine', label: 'My requests' },
        ];
        if (role === 'finance') req.push({ id: 'req-review', label: 'To review', badge: counts.to_review || null }, { id: 'req-pay', label: 'To pay', badge: counts.to_pay || null });
        if (role === 'ceo') req.push({ id: 'req-approve', label: 'To approve', badge: counts.to_approve || null });
        if (role === 'finance' || role === 'ceo' || role === 'coo') req.push({ id: 'req-all', label: 'All requests' });
        const out: MenuGroup[] = [
            { id: 'home', label: 'Home', icon: Home, items: [{ id: 'home', label: 'Home', icon: Home }] },
            { id: 'requests', label: 'Requests', icon: Send, badge: needsMe || null, items: req },
        ];
        if (role === 'marketing' || role === 'coo') {
            out.push({ id: 'reports', label: 'Reports', icon: CalendarDays, items: role === 'coo'
                ? [{ id: 'rep-overview', label: 'School overview' }, { id: 'rep-agents', label: 'Registrations by agent' }]
                : [{ id: 'rep-day', label: 'Daily' }, { id: 'rep-week', label: 'Weekly' }, { id: 'rep-month', label: 'Monthly' }] });
            out.push({ id: 'agents', label: 'Agents', icon: Users, items: [{ id: 'agents', label: 'My agents' }, { id: 'agents-call', label: 'Who to call' }] });
        }
        // The numbers report (the Monday report for any day, week, month or dates) for the CEO, COO and Marketing desks
        if (role === 'coo' || role === 'ceo' || role === 'marketing') out.push({ id: 'weekly', label: 'Numbers report', icon: ClipboardList, items: [{ id: 'weekly', label: 'Numbers report', icon: ClipboardList }] });
        if (role === 'coo' || role === 'ceo' || role === 'marketing') out.push({ id: 'growth', label: 'Growth', icon: TrendingUp, items: [{ id: 'growth', label: 'Growth report', icon: TrendingUp }] });
        // Agents' outreach report (the Weekly Outreach Template, rolled up) for the CEO, COO and Marketing desks
        if (role === 'coo' || role === 'ceo' || role === 'marketing') out.push({ id: 'outreach', label: 'Outreach report', icon: FileSpreadsheet, items: [{ id: 'outreach', label: 'Outreach report', icon: FileSpreadsheet }, { id: 'agentpeople', label: 'People agents entered', icon: Users }] });
        // Super agent: register people for agents who have no smartphone or email (Marketing desk only)
        if (role === 'marketing') out.push({ id: 'superagent', label: 'Register for an agent', icon: UserCog, items: [{ id: 'superagent', label: 'Register for an agent', icon: UserCog }] });
        if (role === 'coo') out.push({ id: 'exams', label: 'Exams', icon: GraduationCap, items: [{ id: 'exams', label: 'Exams' }] });
        out.push({ id: 'goto', label: 'Go to', icon: BookOpen, items: GO_TO[role].map(t => ({ id: `go:${t.path}`, label: t.title, icon: t.icon })) });
        return out;
    }, [role, counts.to_review, counts.to_pay, counts.to_approve, needsMe]);

    const activeId = tab === 'home' ? 'home'
        : tab === 'reports' ? (role === 'coo' ? (rs === 'overview' ? 'rep-overview' : 'rep-agents') : `rep-${['day', 'week', 'month'].includes(rp) ? rp : 'day'}`)
        : tab === 'growth' ? 'growth'
        : tab === 'weekly' ? 'weekly'
        : tab === 'outreach' ? 'outreach'
        : tab === 'superagent' ? 'superagent'
        : tab === 'agentpeople' ? 'agentpeople'
        : tab === 'exams' ? 'exams'
        : tab === 'agents' ? (atab === 'followup' ? 'agents-call' : 'agents')
        : `req-${['new', 'mine', 'review', 'pay', 'approve', 'all'].includes(rtab) ? rtab : 'mine'}`;

    const select = (l: MenuLeaf) => {
        if (l.id === 'home') return goTab('home');
        if (l.id === 'rep-overview') return goTab('reports', { rp: 'day', rs: 'overview' });
        if (l.id === 'rep-agents') return goTab('reports', { rp: 'day', rs: 'agents' });
        if (l.id.startsWith('rep-')) return goTab('reports', { rp: l.id.slice(4) });
        if (l.id === 'growth') return goTab('growth');
        if (l.id === 'weekly') return goTab('weekly');
        if (l.id === 'outreach') return goTab('outreach');
        if (l.id === 'superagent') return goTab('superagent');
        if (l.id === 'agentpeople') return goTab('agentpeople');
        if (l.id === 'exams') return goTab('exams');
        if (l.id === 'agents') return goTab('agents');
        if (l.id === 'agents-call') return goTab('agents', { atab: 'followup' });
        if (l.id.startsWith('req-')) return goTab('requests', { rtab: l.id.slice(4) });
        if (l.id.startsWith('go:')) return go(l.id.slice(3));
    };

    const bottomItems = [
        { id: 'home', label: 'Home', icon: <Home size={22} />, onSelect: () => goTab('home') },
        ...((role === 'marketing' || role === 'coo') ? [
            { id: 'reports', label: 'Reports', icon: <CalendarDays size={22} />, onSelect: () => goTab('reports') },
            { id: 'agents', label: 'Agents', icon: <Users size={22} />, onSelect: () => goTab('agents') },
        ] : []),
        ...((role === 'ceo' || role === 'marketing') ? [{ id: 'growth', label: 'Growth', icon: <TrendingUp size={22} />, onSelect: () => goTab('growth') }] : []),
        ...(role === 'coo' ? [{ id: 'exams', label: 'Exams', icon: <GraduationCap size={22} />, onSelect: () => goTab('exams') }] : []),
        { id: 'requests', label: 'Requests', icon: <Send size={22} />, onSelect: () => goTab('requests'), badge: needsMe || null },
    ];
    const title = role ? WORKSPACE_INFO[role].title : 'My desk';

    return (
        <SideShell
            title={title}
            switcherCurrent="workspace"
            groups={groups}
            activeId={activeId}
            onSelect={select}
            bottomItems={bottomItems}
            bottomActiveId={tab}
        >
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
                    {tab === 'reports' && (rs === 'overview' ? <OverviewReports /> : <MarketingReports onSwitch={role === 'coo' ? () => goTab('reports', { rp, rs: 'overview' }) : undefined} />)}
                    {tab === 'growth' && <GrowthReport />}
                    {tab === 'weekly' && <WeeklyNumbersReport />}
                    {tab === 'outreach' && <OutreachDeskReport role={role} />}
                    {tab === 'superagent' && <SuperAgentDesk />}
                    {tab === 'agentpeople' && <AgentPeople />}
                    {tab === 'exams' && <ExamsDesk />}
                    {tab === 'requests' && <RequisitionsHub initialTab={rtab || undefined} hideTabs />}
                </>
            )}
        </SideShell>
    );
};

export default WorkspaceShell;
