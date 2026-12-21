import React, { useCallback, useEffect, useState } from 'react';
import { ClipboardList, TrendingUp } from 'lucide-react';
import { supabaseClient } from '../../../lib/supabaseClient';
import { GLOSSARY } from '../../../lib/peopleMetrics';
import RequisitionCard from '../requisitions/RequisitionCard';
import { HomeProps, LinkCard, NewRequestButton, Notice, Section, StatsStrip } from './WorkspaceUi';
import { usePeopleSummary } from './usePeopleSummary';
import { FreeCoursesLine } from './FreeCoursesSummary';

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
                <div className="flex flex-col gap-3">
                    {waiting.slice(0, 3).map(r => <RequisitionCard key={r.id} req={r as never} role="ceo" onChanged={() => void reload()} />)}
                </div>
                {waiting.length > 3 && (
                    <button type="button" onClick={() => go('/workspace?tab=requests&rtab=approve')} className="press mt-3 w-full min-h-[48px] rounded-[16px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 text-[15px] font-extrabold border-0 cursor-pointer">See all {waiting.length} waiting</button>
                )}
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
                <div className="mt-3"><FreeCoursesLine go={go} /></div>
            </Section>
            <div className="mt-5"><NewRequestButton go={go} /></div>
        </div>
    );
};

export default CeoHome;
