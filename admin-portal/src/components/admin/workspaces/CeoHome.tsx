import React, { useCallback, useEffect, useState } from 'react';
import { BarChart3, BookOpen, Users } from 'lucide-react';
import { supabaseClient } from '../../../lib/supabaseClient';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import RequisitionCard from '../requisitions/RequisitionCard';
import { PagedList } from '../Pagination';
import { HomeProps, LinkCard, NewRequestButton, Notice, Section, Tile, TileGrid } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';

const CeoHome: React.FC<HomeProps> = ({ go }) => {
    const { metrics, loading } = usePeopleSummary();
    const [waiting, setWaiting] = useState<{ id: string }[]>([]);
    const [err, setErr] = useState<string | null>(null);
    const [busy, setBusy] = useState(true);

    const reload = useCallback(async () => {
        setBusy(true);
        try {
            const { data, error } = await supabaseClient.rpc('req_list', { p_scope: 'approve' });
            if (error) setErr('Could not load the requests. Pull to refresh or try again.');
            else { setErr(null); setWaiting((data || []) as { id: string }[]); }
        } catch { setErr('Could not load the requests. Pull to refresh or try again.'); }
        setBusy(false);
    }, []);
    useEffect(() => { void reload(); }, [reload]);

    const v = (n: number | undefined) => (loading || n === undefined ? '...' : n);
    return (
        <div>
            <Section title="Waiting for your approval">
                {busy && waiting.length === 0 && <p className="m-0 text-sm text-[#6B6680] dark:text-slate-400">Loading...</p>}
                {!busy && !err && waiting.length === 0 && <p className="m-0 text-base text-[#6B6680] dark:text-slate-400">Nothing is waiting for you. All clear.</p>}
                {err && <Notice>{err}</Notice>}
                <PagedList items={waiting} className="flex flex-col gap-3">
                    {r => <RequisitionCard key={r.id} req={r as never} role="ceo" onChanged={() => void reload()} />}
                </PagedList>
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
            <Section title="Look deeper">
                <div className="flex flex-col gap-2">
                    <LinkCard title="Analytics" sub="Traffic and sign-ups over time" icon={<BarChart3 size={22} />} onClick={() => go('/analytics')} />
                    <LinkCard title="Course stats" sub="How students move through the course" icon={<BookOpen size={22} />} onClick={() => go('/learning?tab=stats')} />
                    <LinkCard title="Team" sub="Staff and agents" icon={<Users size={22} />} onClick={() => go('/team')} />
                </div>
            </Section>
            <div className="mt-5"><NewRequestButton go={go} /></div>
        </div>
    );
};

export default CeoHome;
