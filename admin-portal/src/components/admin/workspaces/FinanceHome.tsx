import React from 'react';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import { HomeProps, NewRequestButton, RequestsRow, Section, StatsStrip } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';

const FinanceHome: React.FC<HomeProps> = ({ go }) => {
    const { counts } = useRequisitionCounts();
    const { metrics } = usePeopleSummary();
    return (
        <div>
            <NewRequestButton go={go} />
            <Section title="Waiting for you">
                <RequestsRow go={go} items={[
                    { label: 'To review', value: counts.to_review, to: '/workspace?tab=requests&rtab=review' },
                    { label: 'To pay', value: counts.to_pay, to: '/workspace?tab=requests&rtab=pay' },
                ]} />
            </Section>
            <Section title="Numbers">
                <StatsStrip items={[
                    { label: GLOSSARY.all.label, value: metrics?.registered ?? '...' },
                    { label: GLOSSARY.paid.label, value: metrics?.paid ?? '...' },
                ]} onClick={() => go('/people')} />
            </Section>
        </div>
    );
};

export default FinanceHome;
