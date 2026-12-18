import type React from 'react';
import {
    Home, UsersRound, GraduationCap, UserCog, LayoutGrid, BookOpen, Calendar, FileQuestion, BarChart3, Handshake, Mail, Wallet, ConciergeBell,
    CalendarDays, ClipboardList, UserCheck, Users, Send, Menu, Megaphone, Banknote, Library, LineChart, Layers, Radio, ClipboardCheck, Eye, Settings2,
} from 'lucide-react';

/**
 * ONE definition of how the admin console is organised. The desktop sidebar, the phone Menu drawer and the More page are all drawn from it.
 * Every page and every hub tab still exists; this only decides where each one is reached from.
 */
export type NavIcon = React.ComponentType<{ size?: number | string; className?: string }>;

export interface PrimaryNavItem { id: string; label: string; icon: NavIcon; }

export interface NavLeaf {
    id: string;
    label: string;
    icon: NavIcon;
    /** Route inside the admin app, e.g. 'learning' */
    route: string;
    /** Hub tab (the ?tab= value), when the page is a tab of a hub */
    tab?: string;
    /** The tab a hub opens on when no ?tab= is given */
    isDefault?: boolean;
}
export interface NavGroup { id: string; label: string; icon: NavIcon; items: NavLeaf[] }

export const ADMIN_NAV: NavGroup[] = [
    {
        // The two home pages sit together: the short daily view and the page with every number
        id: 'today', label: 'Today', icon: Home, items: [
            { id: 'today', label: 'Today', icon: Home, route: 'today' },
            { id: 'x-dashboard', label: 'Full dashboard', icon: LayoutGrid, route: 'dashboard' },
        ],
    },
    {
        id: 'people', label: 'People', icon: UsersRound, items: [
            { id: 'p-everyone', label: 'Everyone', icon: UsersRound, route: 'people', tab: 'everyone', isDefault: true },
            { id: 'p-directory', label: 'Directory', icon: ClipboardList, route: 'people', tab: 'directory' },
            { id: 'p-signups', label: 'Outreach sign-ups', icon: Megaphone, route: 'people', tab: 'signups' },
            { id: 'p-agentpeople', label: 'People agents entered', icon: Users, route: 'people', tab: 'agentpeople' },
        ],
    },
    {
        // Learning is split in two short lists: the courses themselves, and the teaching around them. Same pages, same addresses.
        id: 'learning', label: 'Courses', icon: GraduationCap, items: [
            { id: 'l-all', label: 'All courses', icon: Library, route: 'learning', tab: 'all', isDefault: true },
            { id: 'l-free', label: 'Free courses', icon: GraduationCap, route: 'learning', tab: 'free' },
            { id: 'l-stats', label: 'Course stats', icon: LineChart, route: 'learning', tab: 'stats' },
            { id: 'l-cohorts', label: 'Cohorts', icon: Layers, route: 'learning', tab: 'cohorts' },
            { id: 'l-courses', label: 'Course setup', icon: Settings2, route: 'learning', tab: 'courses' },
        ],
    },
    {
        id: 'teaching', label: 'Teaching', icon: Radio, items: [
            { id: 'l-live', label: 'Live classes', icon: Radio, route: 'learning', tab: 'live' },
            { id: 'l-exams', label: 'Exams', icon: FileQuestion, route: 'learning', tab: 'exams' },
            { id: 'l-events', label: 'Events', icon: Calendar, route: 'learning', tab: 'events' },
            { id: 'l-instructors', label: 'Instructors', icon: UserCheck, route: 'learning', tab: 'instructors' },
        ],
    },
    {
        id: 'frontdesk', label: 'Front desk', icon: ConciergeBell, items: [
            { id: 'fd-desk', label: 'Front desk workspace', icon: ConciergeBell, route: 'desk' },
            { id: 'fd-hq', label: 'HQ attendance', icon: ClipboardCheck, route: 'learning', tab: 'hq' },
        ],
    },
    {
        id: 'team', label: 'Team', icon: UserCog, items: [
            { id: 't-agents', label: 'Agents', icon: Users, route: 'team', tab: 'agents', isDefault: true },
            { id: 't-staff', label: 'Staff and links', icon: UserCog, route: 'team', tab: 'staff' },
            { id: 't-supervision', label: 'Supervision', icon: Eye, route: 'team', tab: 'supervision' },
        ],
    },
    {
        id: 'marketing', label: 'Marketing', icon: Megaphone, items: [
            { id: 'm-analytics', label: 'Traffic and clicks', icon: BarChart3, route: 'analytics' },
            { id: 'm-partners', label: 'Partners', icon: Handshake, route: 'partners' },
            { id: 'm-mails', label: 'Mails', icon: Mail, route: 'mails' },
        ],
    },
    {
        id: 'money', label: 'Money', icon: Banknote, items: [
            { id: 'money-wallet', label: 'Wallet and ledger', icon: Wallet, route: 'wallet' },
            { id: 'money-requests', label: 'Requests for money', icon: Send, route: 'requisitions' },
        ],
    },
    {
        id: 'more', label: 'More', icon: LayoutGrid, items: [
            { id: 'x-week', label: 'My week', icon: CalendarDays, route: 'week' },
        ],
    },
];

const ALL_LEAVES: NavLeaf[] = ADMIN_NAV.flatMap(g => g.items);

/** Older page addresses (still valid) and the menu item they belong to. */
const LEGACY_ROUTE_LEAF: Record<string, string> = {
    enrollments: 'p-directory', registrations: 'p-signups', 'free-course': 'l-free', 'live-classes': 'l-live', courses: 'l-courses',
    cohorts: 'l-cohorts', exams: 'l-exams', events: 'l-events', instructors: 'l-instructors', agents: 't-agents', staff: 't-staff',
    analytics: 'm-analytics', partners: 'm-partners', mails: 'm-mails', wallet: 'money-wallet', requisitions: 'money-requests',
    week: 'x-week', dashboard: 'x-dashboard', desk: 'fd-desk', today: 'today',
};

/** The menu item that is open for a route (the first path part) and the ?tab= value. Empty when none (for example the More page). */
export function activeLeafId(route: string, tab: string | null | undefined): string {
    const exact = tab ? ALL_LEAVES.find(l => l.route === route && l.tab === tab) : undefined;
    if (exact) return exact.id;
    const byDefault = ALL_LEAVES.find(l => l.route === route && l.isDefault);
    if (byDefault) return byDefault.id;
    return LEGACY_ROUTE_LEAF[route] || ALL_LEAVES.find(l => l.route === route && !l.tab)?.id || '';
}

/** The address (without the app prefix) of a menu item, e.g. 'learning?tab=stats'. */
export const leafPath = (l: NavLeaf): string => `${l.route}${l.tab ? `?tab=${l.tab}` : ''}`;

/** Phone bottom bar: the four places an admin goes most, plus Menu, which opens the full grouped list. */
export const ADMIN_PRIMARY: PrimaryNavItem[] = [
    { id: 'today', label: 'Today', icon: Home },
    { id: 'people', label: 'People', icon: UsersRound },
    { id: 'learning', label: 'Learning', icon: GraduationCap },
    { id: 'team', label: 'Team', icon: UserCog },
    { id: 'menu', label: 'Menu', icon: Menu },
];

export const INSTRUCTOR_PRIMARY: PrimaryNavItem[] = [
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'cohorts', label: 'Cohorts', icon: Calendar },
    { id: 'exams', label: 'Exams', icon: FileQuestion },
    { id: 'events', label: 'Events', icon: Calendar },
];

const BOTTOM_GROUPS = ['today', 'people', 'learning', 'team'];

/** Which bottom-bar item a page belongs to, so the right one stays highlighted on every page. Everything else lights up Menu. */
export const groupOf = (tab: string, tabParam?: string | null): string => {
    const id = activeLeafId(tab, tabParam);
    const group = ADMIN_NAV.find(g => g.items.some(i => i.id === id));
    // Teaching pages live on the Learning page, so they light up Learning on the phone bar
    const gid = group?.id === 'teaching' ? 'learning' : group?.id;
    return gid && BOTTOM_GROUPS.includes(gid) ? gid : 'menu';
};

/** Plain titles for the top bar on a phone. */
export const PAGE_TITLES: Record<string, string> = {
    requisitions: 'Requests for money',
    today: 'Today', week: 'My week', more: 'Menu', dashboard: 'Full dashboard',
    people: 'People', enrollments: 'Directory', registrations: 'Outreach sign-ups',
    learning: 'Learning', 'free-course': 'Free courses', 'live-classes': 'Live classes',
    courses: 'Course setup', cohorts: 'Cohorts', exams: 'Exams', events: 'Events', instructors: 'Instructors',
    team: 'Team', agents: 'Agents', staff: 'Staff and links',
    analytics: 'Traffic and clicks', partners: 'Partners', mails: 'Mails', wallet: 'Wallet and ledger',
};

/** Kept for older imports. */
export interface MoreItem { id: string; label: string; hint: string; icon: NavIcon; }
