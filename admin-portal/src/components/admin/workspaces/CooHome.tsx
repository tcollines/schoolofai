import React from 'react';
import { BarChart3, BookOpen, ConciergeBell, ListChecks, Users } from 'lucide-react';
import { useRequisitionCounts } from '../../../lib/requisitions';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import { HomeProps, LinkCard, NewRequestButton, Section, Tile, TileGrid } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';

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
                <TileGrid>
                    <Tile label={GLOSSARY.all.label} value={v(metrics?.registered)} />
                    <Tile label={GLOSSARY.account.label} value={v(metrics?.hasAccount)} />
                    <Tile label={GLOSSARY.studying.label} value={v(metrics?.studying)} />
                    <Tile label={GLOSSARY.completed.label} value={v(metrics?.completed)} />
                    <Tile label={GLOSSARY.paid.label} value={v(metrics?.paid)} />
                </TileGrid>
            </Section>
            <Section title="Requests across the school">
                <TileGrid>
                    <Tile label="With Finance" value={counts.to_review} />
                    <Tile label="With the CEO" value={counts.to_approve} />
                    <Tile label="To be paid" value={counts.to_pay} />
                </TileGrid>
                <button type="button" onClick={() => go('/workspace?tab=requests&rtab=all')} className="press mt-3 w-full min-h-[48px] rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 text-[15px] font-extrabold border-0 cursor-pointer">See all requests</button>
            </Section>
            <Section title="Go to">
                <div className="flex flex-col gap-2">
                    <LinkCard title="People" sub="Everyone registered, with their stage" icon={<Users size={22} />} onClick={() => go('/people')} />
                    <LinkCard title="Learning" sub="Courses, classes and exams" icon={<BookOpen size={22} />} onClick={() => go('/learning')} />
                    <LinkCard title="Team" sub="Staff and agents" icon={<ListChecks size={22} />} onClick={() => go('/team')} />
                    <LinkCard title="Front desk" sub="Walk-ins, calls and attendance" icon={<ConciergeBell size={22} />} onClick={() => go('/desk')} />
                    <LinkCard title="Analytics" sub="Traffic and sign-ups over time" icon={<BarChart3 size={22} />} onClick={() => go('/analytics')} />
                </div>
            </Section>
            <div className="mt-5"><NewRequestButton go={go} /></div>
        </div>
    );
};

export default CooHome;
