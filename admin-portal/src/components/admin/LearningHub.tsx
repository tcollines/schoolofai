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
    { id: 'free', label: 'Fundamentals of AI' },
    { id: 'live', label: 'Live classes' },
    { id: 'cohorts', label: 'Cohorts' },
    { id: 'exams', label: 'Exams' },
    { id: 'events', label: 'Events' },
    { id: 'instructors', label: 'Instructors' },
    { id: 'courses', label: 'Course setup' },
];

const LearningHub: React.FC = () => {
    const [tab, setTab] = useHubTab(TABS);
    return (
        <div>
            <HubTabs tabs={TABS} active={tab} onChange={setTab} label="Learning" />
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
