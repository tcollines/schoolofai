import React, { useMemo } from 'react';
import { Check, Copy, Download, Loader2 } from 'lucide-react';
import { CARD, MUTED } from '../../learn/learnUi';
import { joinLink } from '../../../src/lib/staffApi';
import AgentLinksPanel from '../AgentLinksPanel';
import { AgentSummary, downloadCsv, formatEatDate, formatEatTime, formatSummaryDate } from './shared';
import { useSupervision } from './SupervisionContext';
import { Pagination, usePaged } from '../../ui/Pagination';
import { Collapsible, DetailGrid, RecordRow } from '../../ui/Compact';

// ONE page for agents. It replaces the old "Today" overview and the old "Agents" page, and keeps every number from both:
//   - the headline numbers (Registered, Signed up, Waiting, Agents) as one strip,
//   - one list of agents (Registered visible; the rest, the links and the student list behind View more),
//   - the daily summary inside a collapsible section.
// Words used everywhere in supervision and in the agent portal: Registered, Signed up (account opened), Waiting (not signed up yet), Agent.

export const agentTypeLabel = (t?: string | null) => (t === 'field_only' ? 'Field agent' : 'Student agent');

const Chip: React.FC<{ tone: 'green' | 'violet' | 'amber' | 'grey'; children: React.ReactNode }> = ({ tone, children }) => {
    const cls = {
        green: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
        violet: 'bg-violet-100 text-violet-800 dark:bg-violet-950/50 dark:text-violet-300',
        amber: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
        grey: 'bg-stone-100 text-stone-600 dark:bg-slate-800 dark:text-slate-300',
    }[tone];
    return <span className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${cls}`}>{children}</span>;
};

const Tile: React.FC<{ label: string; value: React.ReactNode; note?: string }> = ({ label, value, note }) => (
    <div className="rounded-[16px] bg-stone-50 dark:bg-slate-800/60 px-3 py-2.5">
        <p className={`m-0 text-[11px] font-bold uppercase tracking-wide ${MUTED}`}>{label}</p>
        <p className="m-0 mt-0.5 text-2xl font-extrabold leading-none">{value}</p>
        {note && <p className={`m-0 mt-1 text-[11px] ${MUTED}`}>{note}</p>}
    </div>
);

/** The students one agent registered. A child component so each list keeps its own page. */
const Roster: React.FC<{ agentId: string }> = ({ agentId }) => {
    const { officerClients, officerClientsLoading } = useSupervision();
    const paged = usePaged(officerClients ?? [], { resetKey: agentId });
    if (officerClientsLoading || !officerClients) return <div className={`py-3 flex items-center gap-2 text-sm ${MUTED}`}><Loader2 className="animate-spin" size={16} /> Loading students...</div>;
    if (officerClients.length === 0) return <p className={`m-0 py-2 text-sm ${MUTED}`}>No students registered yet.</p>;
    return (
        <div ref={paged.topRef} className="space-y-2">
            {paged.rows.map((c, idx) => (
                <RecordRow
                    key={`${c.phone || c.name}-${idx}`}
                    title={c.name || '(no name)'}
                    sub={formatEatDate(c.joined)}
                    chip={<Chip tone="violet">{c.stage}</Chip>}
                    more={<DetailGrid items={[{ label: 'Phone', value: c.phone }, { label: 'Email', value: c.email }, { label: 'Location', value: c.location }, { label: 'Joined', value: formatEatDate(c.joined) }]} />}
                />
            ))}
            <Pagination paged={paged} />
        </div>
    );
};

const AgentsPage: React.FC = () => {
    const {
        agents, sortedAgents, totals, convPct, openOfficerId, openOfficerRoster, openOfficer, officerClients, copiedKey, copyText,
        handleToggleActive, togglingId, todayYmd,
        summaryTotals, summaryDate, setSummaryDate, summaryQuickRange, setSummaryQuickRange, summaryOfficer, setSummaryOfficer,
        summaryOfficers, filteredRegSummary,
    } = useSupervision();

    const agentsPaged = usePaged(sortedAgents);
    const dailyPaged = usePaged(filteredRegSummary, { resetKey: `${summaryDate}|${summaryQuickRange}|${summaryOfficer}` });
    const indexOf = useMemo(() => new Map(sortedAgents.map((a, i) => [a.id, i] as [string, number])), [sortedAgents]);

    /** From a daily row: show that agent in the list (right page, opened, scrolled to). */
    const showAgent = (id: string) => {
        const i = indexOf.get(id);
        if (i === undefined) return;
        agentsPaged.setPage(Math.floor(i / agentsPaged.size) + 1);
        if (openOfficerId !== id) void openOfficerRoster(id);
        setTimeout(() => document.getElementById(`agent-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 250);
    };

    const renderAgent = (a: AgentSummary) => {
        const isOpen = openOfficerId === a.id;
        const waiting = a.waiting ?? Math.max(0, a.registered - a.accounts);
        return (
            <RecordRow
                key={a.id}
                id={`agent-${a.id}`}
                className={a.active ? '' : 'opacity-60'}
                title={a.name}
                sub={`Today ${a.registered_today || 0} · Signed up ${a.accounts}`}
                chip={<Chip tone={a.agent_type === 'field_only' ? 'green' : 'violet'}>{agentTypeLabel(a.agent_type)}</Chip>}
                value={a.registered}
                valueLabel="Registered"
                open={isOpen}
                onToggle={() => void openOfficerRoster(a.id)}
                more={isOpen ? (
                    <div className="space-y-3">
                        <DetailGrid items={[
                            { label: 'Email', value: a.email },
                            { label: 'Agent code', value: a.staff_code },
                            { label: 'Registered', value: a.registered },
                            { label: 'Registered today', value: a.registered_today || 0 },
                            { label: 'Signed up', value: a.accounts },
                            { label: 'Waiting', value: waiting },
                            { label: 'Status', value: a.active ? 'Switched on' : 'Switched off' },
                        ]} />
                        <div className="flex flex-wrap gap-2">
                            {a.slug ? (
                                <button type="button" onClick={() => void copyText(joinLink(a.slug), `row-${a.id}`)}
                                    className="inline-flex items-center justify-center gap-1.5 px-4 min-h-[48px] rounded-xl text-sm font-bold bg-indigo-600 hover:bg-indigo-700 text-white">
                                    {copiedKey === `row-${a.id}` ? <><Check size={15} /> Copied</> : <><Copy size={15} /> Copy link</>}
                                </button>
                            ) : <span className="text-sm text-stone-400 self-center">No link yet</span>}
                            <button type="button" disabled={togglingId === a.id} onClick={() => void handleToggleActive(a)}
                                className="px-4 min-h-[48px] rounded-xl text-sm font-bold border border-stone-300 dark:border-slate-700">
                                {togglingId === a.id ? '...' : a.active ? 'Switch off' : 'Switch on'}
                            </button>
                            {officerClients && officerClients.length > 0 && openOfficer && (
                                <button type="button"
                                    onClick={() => downloadCsv(
                                        `welile-${openOfficer.slug}-students-${todayYmd}.csv`,
                                        ['Date', 'Name', 'Phone', 'Email', 'Location', 'Stage'],
                                        officerClients.map(c => [formatEatDate(c.joined), c.name, c.phone || '', c.email || '', c.location || '', c.stage])
                                    )}
                                    className="inline-flex items-center gap-1.5 px-4 min-h-[48px] rounded-xl text-sm font-bold border border-stone-300 dark:border-slate-700">
                                    <Download size={15} /> Export CSV
                                </button>
                            )}
                        </div>
                        <Collapsible title={`Students${officerClients ? ` (${officerClients.length})` : ''}`} defaultOpen><Roster agentId={a.id} /></Collapsible>
                        {openOfficer && openOfficer.id === a.id && <Collapsible title="All links"><AgentLinksPanel agent={openOfficer} /></Collapsible>}
                    </div>
                ) : <div />}
            />
        );
    };

    return (
        <div className="space-y-5">
            <section className={`${CARD} rounded-2xl p-4`}>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <Tile label="Registered" value={totals.registered.toLocaleString()} note={`${totals.today} today · ${totals.week} in 7 days`} />
                    <Tile label="Signed up" value={totals.accounts.toLocaleString()} note={`${convPct}% of registered`} />
                    <Tile label="Waiting" value={totals.waiting.toLocaleString()} note="Not signed up yet" />
                    <Tile label="Agents" value={totals.active} note={`${totals.fieldOnly} field · ${agents.length} in all`} />
                </div>
            </section>

            <section>
                <div className="flex items-end justify-between px-1 mb-2">
                    <h2 className="m-0 text-lg font-extrabold">Agents</h2>
                    <span className={`text-sm font-semibold ${MUTED}`}>{sortedAgents.length} in all</span>
                </div>
                <div ref={agentsPaged.topRef} className="space-y-2">
                    {agentsPaged.rows.map(renderAgent)}
                    {sortedAgents.length === 0 && <p className={`py-6 text-center text-sm ${MUTED}`}>No agents yet.</p>}
                </div>
                <Pagination paged={agentsPaged} />
            </section>

            <Collapsible
                title="Daily summary"
                summary={`${summaryTotals.total.toLocaleString()} registered · ${summaryTotals.opened} signed up · ${summaryTotals.waiting} waiting`}
            >
                <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                        <div className="inline-flex rounded-lg border border-stone-300 dark:border-slate-700 overflow-hidden text-xs font-semibold">
                            {([['all', 'All'], ['today', 'Today'], ['7d', '7 days']] as const).map(([val, label]) => (
                                <button key={val} onClick={() => { setSummaryDate(''); setSummaryQuickRange(val); }}
                                    className={`px-3 min-h-[44px] ${!summaryDate && summaryQuickRange === val ? 'bg-indigo-600 text-white' : 'bg-white dark:bg-slate-900'}`}>{label}</button>
                            ))}
                        </div>
                        <input type="date" value={summaryDate} onChange={e => setSummaryDate(e.target.value)} aria-label="Filter by date"
                            className="rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 min-h-[44px] text-xs" />
                        <select value={summaryOfficer} onChange={e => setSummaryOfficer(e.target.value)} aria-label="Filter by agent"
                            className="rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 min-h-[44px] text-xs font-semibold">
                            <option value="all">All agents</option>
                            {summaryOfficers.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                        </select>
                        <button
                            onClick={() => downloadCsv(
                                `welile-supervision-summary-${todayYmd}.csv`,
                                ['Date', 'Agent', 'Type', 'Registered', 'Signed up', 'Waiting', 'Conversion %', 'Locations', 'Time window (EAT)'],
                                filteredRegSummary.map(r => [
                                    r.reg_date, r.field_officer, r.agent_type === 'field_only' ? 'Field agent' : 'Student agent',
                                    r.total_registered, r.accounts_opened, r.waiting_signup, `${r.conversion_pct}%`,
                                    (r.top_locations || []).map(l => `${l.location} (${l.count})`).join('; '),
                                    `${formatEatTime(r.first_reg_at)} - ${formatEatTime(r.last_reg_at)}`,
                                ])
                            )}
                            disabled={filteredRegSummary.length === 0}
                            className="inline-flex items-center gap-1 px-3 min-h-[44px] rounded-lg text-sm font-semibold border border-stone-300 dark:border-slate-700 disabled:opacity-50"
                        >
                            <Download size={13} /> CSV
                        </button>
                    </div>
                    {filteredRegSummary.length === 0 ? (
                        <p className={`py-4 text-center text-sm ${MUTED}`}>No registrations recorded for this selection.</p>
                    ) : (
                        <div ref={dailyPaged.topRef} className="space-y-2">
                            {dailyPaged.rows.map(row => {
                                const first = formatEatTime(row.first_reg_at); const last = formatEatTime(row.last_reg_at);
                                return (
                                    <RecordRow
                                        key={`${row.reg_date}-${row.staff_id}`}
                                        title={row.field_officer}
                                        sub={formatSummaryDate(row.reg_date)}
                                        chip={row.reg_date === todayYmd ? <Chip tone="green">Today</Chip> : undefined}
                                        value={row.total_registered}
                                        valueLabel="Registered"
                                        more={(
                                            <div className="space-y-3">
                                                <DetailGrid items={[
                                                    { label: 'Agent type', value: agentTypeLabel(row.agent_type) },
                                                    { label: 'Agent code', value: row.staff_code },
                                                    { label: 'Signed up', value: row.accounts_opened },
                                                    { label: 'Waiting', value: row.waiting_signup },
                                                    { label: 'Time window', value: first === last ? `${first} EAT` : `${first} – ${last} EAT` },
                                                    { label: 'Locations', value: (row.top_locations || []).map(l => `${l.location} ${l.count}`).join(', ') },
                                                ]} />
                                                <button type="button" onClick={() => showAgent(row.staff_id)} className="min-h-[48px] px-4 rounded-xl text-sm font-bold bg-indigo-600 text-white">Open this agent</button>
                                            </div>
                                        )}
                                    />
                                );
                            })}
                            <Pagination paged={dailyPaged} />
                            <p className="m-0 text-sm font-bold">Total: {summaryTotals.total.toLocaleString()} registered · {summaryTotals.opened} signed up · {summaryTotals.waiting} waiting</p>
                        </div>
                    )}
                </div>
            </Collapsible>
        </div>
    );
};

export default AgentsPage;
