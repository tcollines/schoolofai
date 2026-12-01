import React from 'react';
import { Download, Search } from 'lucide-react';
import { CARD, MUTED } from '../../learn/learnUi';
import { downloadCsv, formatEatDateTime, INPUT } from './shared';
import { useSupervision } from './SupervisionContext';
import { Pagination, usePaged } from '../../ui/Pagination';
import { DetailGrid, RecordRow } from '../../ui/Compact';

/** Page 4: every registration made by field-only agents and student agents. */
const RegistrationsPage: React.FC = () => {
    const {
        filteredRecentRegs, regSearch, setRegSearch, regOfficerFilter, setRegOfficerFilter, summaryOfficers, todayYmd,
    } = useSupervision();

    const paged = usePaged(filteredRecentRegs);

    return (
        <section className={`${CARD} rounded-2xl p-5 space-y-4`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="font-bold text-base">Registrations ({filteredRecentRegs.length})</h2>
                    <p className={`text-xs ${MUTED}`}>Every student registered by an agent. Tap View more for phone, email, location and agent.</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="relative w-full sm:w-auto">
                        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                        <input
                            value={regSearch}
                            onChange={e => setRegSearch(e.target.value)}
                            placeholder="Search student, phone, location..."
                            className={`${INPUT} pl-8 min-h-[44px] text-sm w-full sm:w-56`}
                        />
                    </div>
                    <select
                        value={regOfficerFilter}
                        onChange={e => setRegOfficerFilter(e.target.value)}
                        className="rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 min-h-[44px] text-sm font-semibold"
                    >
                        <option value="all">All agents</option>
                        {summaryOfficers.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
                    </select>
                    <button
                        onClick={() => downloadCsv(
                            `welile-all-registrations-${todayYmd}.csv`,
                            ['Date & Time (EAT)', 'Student', 'Phone', 'Email', 'Location', 'Agent', 'Agent Type', 'Programme', 'Status'],
                            filteredRecentRegs.map(r => [
                                formatEatDateTime(r.created_at), r.full_name, r.phone, r.email || '',
                                r.location || '', r.field_officer, r.agent_type === 'field_only' ? 'Field agent' : 'Student agent',
                                r.course_title, r.status,
                            ])
                        )}
                        disabled={filteredRecentRegs.length === 0}
                        className="inline-flex items-center gap-1 px-3 min-h-[44px] rounded-lg text-sm font-semibold border border-stone-300 dark:border-slate-700 disabled:opacity-50"
                    >
                        <Download size={13} /> Export CSV
                    </button>
                </div>
            </div>

            <div ref={paged.topRef} className="space-y-2">
                {paged.rows.map(r => (
                    <RecordRow
                        key={r.id}
                        title={r.full_name}
                        sub={formatEatDateTime(r.created_at)}
                        chip={<span className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-full ${r.status === 'account_created' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'}`}>{r.status === 'account_created' ? 'Signed up' : 'Waiting'}</span>}
                        more={<DetailGrid items={[
                            { label: 'Phone', value: r.phone }, { label: 'Email', value: r.email }, { label: 'Location', value: r.location },
                            { label: 'Agent', value: r.field_officer }, { label: 'Agent type', value: r.agent_type === 'field_only' ? 'Field agent' : 'Student agent' },
                            { label: 'Programme', value: r.course_title },
                        ]} />}
                    />
                ))}
                {filteredRecentRegs.length === 0 && <p className={`py-8 text-center text-sm ${MUTED}`}>No registrations found.</p>}
            </div>
            <Pagination paged={paged} />
        </section>
    );
};

export default RegistrationsPage;
