import React from 'react';
import HubTabs, { HubTab, useHubTab } from './HubTabs';
import CourseStats from './CourseStats';
import CoursesOverview from './CoursesOverview';
import HqAttendance from './HqAttendance';
import AdminFreeCourse from './AdminFreeCourse';
import AdminLiveSessions from './AdminLiveSessions';
import AdminCourses from './AdminCourses';
import CohortScheduler from './CohortScheduler';
import AdminExams from './AdminExams';
import AdminEvents from './AdminEvents';
import AdminInstructors from './AdminInstructors';

const TABS: HubTab[] = [
    { id: 'all', label: 'All courses' },
    { id: 'stats', label: 'Course stats' },
    { id: 'hq', label: 'HQ attendance' },
    { id: 'free', label: 'Free courses' },
    { id: 'live', label: 'Live classes' },
    { id: 'cohorts', label: 'Cohorts' },
    { id: 'exams', label: 'Exams' },
    { id: 'events', label: 'Events' },
    { id: 'instructors', label: 'Instructors' },
    { id: 'courses', label: 'Course setup' },
];

/** The tab row only shows the tabs of the list the open tab belongs to, matching the menu (Courses / Teaching / Front desk). */
const TAB_GROUPS: string[][] = [
    ['all', 'free', 'stats', 'cohorts', 'courses'],
    ['live', 'exams', 'events', 'instructors'],
    ['hq'],
];
const tabsFor = (active: string): HubTab[] => {
    const ids = TAB_GROUPS.find(g => g.includes(active)) || TAB_GROUPS[0];
    return ids.map(id => TABS.find(t => t.id === id)!).filter(Boolean);
};

const LearningHub: React.FC = () => {
    const [tab, setTab] = useHubTab(TABS);
    return (
        <div>
            {tabsFor(tab).length > 1 && <HubTabs tabs={tabsFor(tab)} active={tab} onChange={setTab} label="Learning" />}
            {tab === 'all' && <CoursesOverview />}
            {tab === 'stats' && <CourseStats />}
            {tab === 'hq' && <HqAttendance />}
            {tab === 'free' && <AdminFreeCourse />}
            {tab === 'live' && <AdminLiveSessions />}
            {tab === 'courses' && <AdminCourses isInstructor={false} />}
            {tab === 'cohorts' && <CohortScheduler />}
            {tab === 'exams' && <AdminExams isInstructor={false} />}
            {tab === 'events' && <AdminEvents />}
            {tab === 'instructors' && <AdminInstructors />}
        </div>
    );
};

export default LearningHub;
