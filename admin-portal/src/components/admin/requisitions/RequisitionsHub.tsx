import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Loader2, RefreshCw } from 'lucide-react';
import { supabaseClient } from '../../../lib/supabaseClient';
import { useWorkspaceRole } from '../../../lib/workspace';
import { ReqScope, Requisition, isDeclined, isOpen, listRequisitions, useRequisitionCounts } from '../../../lib/requisitions';
import { card, chip, errorBox } from '../frontDeskUi';
import RequisitionCard from './RequisitionCard';
import { PagedList } from '../Pagination';
import RequisitionForm from './RequisitionForm';

type TabId = 'new' | 'mine' | 'review' | 'pay' | 'approve' | 'all';
type Filter = 'open' | 'paid' | 'declined' | 'all';

const SCOPE: Record<Exclude<TabId, 'new'>, ReqScope> = { mine: 'mine', review: 'review', pay: 'pay', approve: 'approve', all: 'all' };

const FILTERS: { id: Filter; label: string }[] = [
    { id: 'open', label: 'Open' },
    { id: 'paid', label: 'Done' },
    { id: 'declined', label: 'Declined' },
    { id: 'all', label: 'All' },
];

const EMPTY: Record<TabId, string> = {
    new: '',
    mine: 'You have not sent any requests yet.',
    review: 'Nothing waiting for you.',
    pay: 'Nothing waiting for you.',
    approve: 'Nothing waiting for you.',
    all: 'There are no requests yet.',
};

interface Props { initialTab?: string; compact?: boolean; hideTabs?: boolean }

const RequisitionsHub: React.FC<Props> = ({ initialTab, compact, hideTabs }) => {
    const { role } = useWorkspaceRole();
    const { counts, reload: reloadCounts } = useRequisitionCounts();
    const [params, setParams] = useSearchParams();
    const [meId, setMeId] = useState<string | null>(null);
    const [items, setItems] = useState<Requisition[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [filter, setFilter] = useState<Filter>('open');

    useEffect(() => {
        let alive = true;
        void supabaseClient.auth.getUser().then(({ data }) => { if (alive) setMeId(data.user?.id ?? null); }).catch(() => undefined);
        return () => { alive = false; };
    }, []);

    const tabs = useMemo(() => {
        const t: { id: TabId; label: string; badge: number }[] = [
            { id: 'new', label: 'New request', badge: 0 },
            { id: 'mine', label: 'My requests', badge: counts.mine_open },
        ];
        if (role === 'finance') {
            t.push({ id: 'review', label: 'To review', badge: counts.to_review });
            t.push({ id: 'pay', label: 'To pay', badge: counts.to_pay });
        }
        if (role === 'ceo') t.push({ id: 'approve', label: 'To approve', badge: counts.to_approve });
        if (role === 'finance' || role === 'ceo' || role === 'coo') t.push({ id: 'all', label: 'All', badge: 0 });
        return t;
    }, [role, counts]);

    const wanted = (params.get('rtab') || initialTab || 'mine') as TabId;
    const tab: TabId = tabs.some(t => t.id === wanted) ? wanted : 'mine';

    const setTab = (id: TabId) => {
        const next = new URLSearchParams(params);
        next.set('rtab', id);
        setParams(next, { replace: true });
    };

    const load = useCallback(async () => {
        if (tab === 'new') return;
        setLoading(true); setError(null);
        const r = await listRequisitions(SCOPE[tab]);
        setLoading(false);
        if (!r.ok) { setError(r.error || 'The list could not be loaded. Please try again.'); setItems([]); return; }
        setItems(Array.isArray(r.data) ? r.data : []);
    }, [tab]);

    useEffect(() => { void load(); }, [load]);

    const changed = () => { void load(); reloadCounts(); };

    const showFilters = tab === 'mine' || tab === 'all';
    const shown = useMemo(() => {
        if (!showFilters || filter === 'all') return items;
        if (filter === 'open') return items.filter(i => isOpen(i.status));
        if (filter === 'paid') return items.filter(i => i.status === 'paid');
        return items.filter(i => isDeclined(i.status) || i.status === 'cancelled');
    }, [items, filter, showFilters]);

    return (
        <section className={compact ? '' : 'p-4'}>
            {!compact && <h1 className="m-0 mb-3 text-2xl font-extrabold">Requisitions</h1>}

            {!hideTabs && <div className="-mx-1 mb-3 flex gap-2 overflow-x-auto px-1 pb-1" role="tablist">
                {tabs.map(t => (
                    <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`${chip(tab === t.id)} shrink-0 whitespace-nowrap`}>
                        {t.label}
                        {t.badge > 0 && (
                            <span className={`ml-2 inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 text-xs font-extrabold ${tab === t.id ? 'bg-white text-violet-700' : 'bg-brand text-white'}`}>{t.badge}</span>
                        )}
                    </button>
                ))}
            </div>}

            {tab === 'new' ? (
                <RequisitionForm onSent={reloadCounts} onSeeMine={() => setTab('mine')} />
            ) : (
                <>
                    <div className="mb-3 flex items-center justify-between gap-2">
                        {showFilters ? (
                            <div className="flex flex-wrap gap-2">
                                {FILTERS.map(f => (
                                    <button key={f.id} type="button" onClick={() => setFilter(f.id)} className={chip(filter === f.id)}>{f.label}</button>
                                ))}
                            </div>
                        ) : <span />}
                        <button type="button" onClick={changed} aria-label="Refresh" disabled={loading} className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] border border-stone-300 dark:border-slate-600">
                            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                        </button>
                    </div>

                    {error && <p className={`${errorBox} mb-3`}>{error}</p>}

                    {loading && items.length === 0 ? (
                        <div className="flex flex-col gap-3" aria-busy="true">
                            {[0, 1, 2].map(i => <div key={i} className={`${card} h-32 animate-pulse border border-stone-100 dark:border-slate-800`} />)}
                            <p className="m-0 flex items-center justify-center gap-2 text-sm text-stone-500 dark:text-slate-400"><Loader2 size={14} className="animate-spin" /> Loading…</p>
                        </div>
                    ) : shown.length === 0 && !error ? (
                        <div className={`${card} p-6 text-center border border-stone-100 dark:border-slate-800`}>
                            <p className="m-0 text-base font-bold">{EMPTY[tab]}</p>
                            {tab === 'mine' && (
                                <button type="button" onClick={() => setTab('new')} className="mt-3 min-h-[56px] rounded-[14px] bg-brand px-5 text-base font-bold text-white">Make a request</button>
                            )}
                        </div>
                    ) : (
                        <PagedList items={shown} resetKey={`${tab}|${filter}`} className="flex flex-col gap-3">
                            {r => <RequisitionCard key={r.id} req={r} role={role} meId={meId} onChanged={changed} />}
                        </PagedList>
                    )}
                </>
            )}
        </section>
    );
};

export default RequisitionsHub;
