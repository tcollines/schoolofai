import React from 'react';
import { ClipboardList, TrendingUp } from 'lucide-react';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import { HomeProps, LinkCard, NewRequestButton, RequestsRow, Section, StatsStrip, Tile, TileGrid } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';
import { FreeCoursesTable } from './FreeCoursesSummary';

const CooHome: React.FC<HomeProps> = ({ go }) => {
    const { counts } = useRequisitionCounts();
    const { metrics, loading } = usePeopleSummary();
    const v = (n: number | undefined) => (loading || n === undefined ? '...' : n);
    return (
        <div>
            <Section title="Needs attention">
                <TileGrid>
                    <Tile label={GLOSSARY.call.label} value={v(metrics?.needsCall)} hint="Tap to see them" onClick={() => go('/people?route=call')} />
                    <Tile label={GLOSSARY.invite.label} value={v(metrics?.invitePending)} hint="Tap to see them" onClick={() => go('/people?route=invite')} />
                </TileGrid>
            </Section>
            <Section title="Key numbers">
                <StatsStrip items={[
                    { label: GLOSSARY.all.label, value: v(metrics?.registered) },
                    { label: GLOSSARY.account.label, value: v(metrics?.hasAccount) },
                    { label: GLOSSARY.studying.label, value: v(metrics?.studying) },
                    { label: GLOSSARY.completed.label, value: v(metrics?.completed) },
                    { label: GLOSSARY.paid.label, value: v(metrics?.paid) },
                ]} onClick={() => go('/people')} />
            </Section>
            <Section title="Growth">
                <div className="mb-3"><LinkCard title="Numbers report" sub="Registrations, studying, website, outreach and HQ for any day, week, month or dates, with Excel" icon={<ClipboardList size={22} />} onClick={() => go('/workspace?tab=weekly')} /></div>
                <LinkCard title="Growth report" sub="Daily, weekly and monthly: registered, accounts, studying, completed, graduated" icon={<TrendingUp size={22} />} onClick={() => go('/workspace?tab=growth')} />
            </Section>
            <Section title="Free courses">
                <FreeCoursesTable go={go} />
            </Section>
            <Section title="Requests">
                <RequestsRow go={go} items={[
                    { label: 'With Finance', value: counts.to_review, to: '/workspace?tab=requests&rtab=all' },
                    { label: 'With the CEO', value: counts.to_approve, to: '/workspace?tab=requests&rtab=all' },
                    { label: 'To be paid', value: counts.to_pay, to: '/workspace?tab=requests&rtab=all' },
                ]} />
            </Section>
            <div className="mt-5"><NewRequestButton go={go} /></div>
        </div>
    );
};

export default CooHome;
