import React from 'react';
import { ClipboardCheck, ConciergeBell, FileText, Users, Wallet } from 'lucide-react';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import { HomeProps, LinkCard, NewRequestButton, Section, Tile, TileGrid } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';

const FinanceHome: React.FC<HomeProps> = ({ go }) => {
    const { counts } = useRequisitionCounts();
    const { metrics } = usePeopleSummary();
    return (
        <div>
            <NewRequestButton go={go} />
            <Section title="Waiting for you">
                <TileGrid>
                    <Tile label="To review" value={counts.to_review} hint="Accept or decline" onClick={() => go('/workspace?tab=requests&rtab=review')} />
                    <Tile label="To pay" value={counts.to_pay} hint="Approved, not paid yet" onClick={() => go('/workspace?tab=requests&rtab=pay')} />
                </TileGrid>
            </Section>
            <Section title="Front desk and money">
                <div className="flex flex-col gap-2">
                    <LinkCard title="Front desk" sub="Walk-ins, calls, attendance and exams" icon={<ConciergeBell size={22} />} onClick={() => go('/desk')} />
                    <LinkCard title="Paper forms" sub="Type in forms that were filled on paper" icon={<FileText size={22} />} onClick={() => go('/desk?tab=register')} />
                    <LinkCard title="Wallet and payments" sub="Money in and out" icon={<Wallet size={22} />} onClick={() => go('/wallet')} />
                    <LinkCard title="People" sub="Everyone registered, with their stage" icon={<Users size={22} />} onClick={() => go('/people')} />
                    <LinkCard title="My requests" sub="Requests you sent and where they are" icon={<ClipboardCheck size={22} />} onClick={() => go('/workspace?tab=requests&rtab=mine')} />
                </div>
            </Section>
            <Section title="Numbers">
                <TileGrid>
                    <Tile label={GLOSSARY.all.label} value={metrics?.registered ?? '...'} />
                    <Tile label={GLOSSARY.paid.label} value={metrics?.paid ?? '...'} />
                </TileGrid>
            </Section>
        </div>
    );
};

export default FinanceHome;
