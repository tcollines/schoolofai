import React, { useEffect, useMemo, useState } from 'react';
import { Loader2, MessageCircle, Phone, Search } from 'lucide-react';
import { supabaseClient } from '../../../../lib/supabaseClient';
import { Card, ErrorBox } from '../marketing/agentUi';

/**
 * People agents entered: everyone an agent registered, plus people on an agent's outreach list, newest first,
 * with one-tap Call and WhatsApp. For Admin and the CEO, COO and Marketing desks (op_agent_people checks this).
 */
interface Person {
    name: string; phone: string | null; email: string | null; staff_id: string; agent: string; agent_code: string; day: string;
    place: string | null; course: string | null; has_account: boolean; consent: boolean | null; smartphone: string | null; source: string;
}
interface Data { total: number; rows: Person[]; agents: { staff_id: string; name: string; code: string }[] }

const MUTED = 'text-[#6B6680] dark:text-slate-400';
const kampalaToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kampala' }).format(new Date());
const addDays = (ymd: string, n: number) => { const d = new Date(`${ymd}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const intl = (phone: string) => { const d = phone.replace(/\D/g, ''); return d.startsWith('0') && d.length === 10 ? `256${d.slice(1)}` : d.length === 9 ? `256${d}` : d; };
const dayText = (ymd: string) => new Date(`${ymd}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const PERIODS = [{ id: 'today', label: 'Today' }, { id: 'week', label: '7 days' }, { id: 'month', label: '30 days' }, { id: 'all', label: 'All' }] as const;
type Period = typeof PERIODS[number]['id'];

const AgentPeople: React.FC = () => {
    const [period, setPeriod] = useState<Period>('week');
    const [agent, setAgent] = useState('');
    const [q, setQ] = useState('');
    const [query, setQuery] = useState('');
    const [data, setData] = useState<Data | null>(null);
    const [busy, setBusy] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => { const t = setTimeout(() => setQuery(q.trim()), 350); return () => clearTimeout(t); }, [q]);
    useEffect(() => {
        let gone = false;
        const today = kampalaToday();
        const from = period === 'today' ? today : period === 'week' ? addDays(today, -6) : period === 'month' ? addDays(today, -29) : null;
        setBusy(true);
        supabaseClient.rpc('op_agent_people', { p_from: from, p_to: null, p_staff: agent || null, p_q: query || null, p_limit: 300 }).then(({ data: d, error: e }) => {
            if (gone) return;
            if (e) setError(/could not find the function|schema cache/i.test(e.message) ? 'This list is not set up on the database yet.' : e.message);
            else { setError(null); setData(d as Data); }
            setBusy(false);
        });
        return () => { gone = true; };
    }, [period, agent, query]);

    const agents = useMemo(() => data?.agents || [], [data]);

    return (
        <div className="flex flex-col gap-3">
            <div>
                <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em]">People agents entered</h2>
                <p className={`m-0 text-[13px] ${MUTED}`}>Everyone the agents registered or put on their outreach list. Tap to call or WhatsApp them.</p>
            </div>
            <div className="grid grid-cols-4 gap-1.5" role="tablist" aria-label="Period">
                {PERIODS.map(p => (
                    <button key={p.id} type="button" role="tab" aria-selected={period === p.id} onClick={() => setPeriod(p.id)}
                        className={`press min-h-[44px] rounded-full border-0 cursor-pointer text-[14px] font-bold ${period === p.id ? 'bg-ink text-white dark:bg-white dark:text-ink' : 'bg-white dark:bg-night-2 text-inherit'}`}>{p.label}</button>
                ))}
            </div>
            <div className="grid sm:grid-cols-2 gap-2">
                <div className="relative">
                    <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
                    <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search name, phone, place or agent" aria-label="Search people"
                        className="w-full h-12 rounded-[14px] bg-white dark:bg-night-2 pl-10 pr-4 text-[15px] border-0" />
                </div>
                <select value={agent} onChange={e => setAgent(e.target.value)} aria-label="Agent" className="w-full h-12 rounded-[14px] bg-white dark:bg-night-2 px-4 text-[15px] border-0">
                    <option value="">All agents</option>
                    {agents.map(a => <option key={a.staff_id} value={a.staff_id}>{a.name} ({a.code})</option>)}
                </select>
            </div>
            {error && <ErrorBox>{error}</ErrorBox>}
            <p className={`m-0 text-[13px] ${MUTED} flex items-center gap-2`}>
                {busy ? <><Loader2 size={14} className="animate-spin" /> Loading...</> : data ? `${data.total.toLocaleString()} ${data.total === 1 ? 'person' : 'people'}${data.total > data.rows.length ? `, newest ${data.rows.length} shown` : ''}` : ''}
            </p>
            <ul className="m-0 p-0 list-none flex flex-col gap-2">
                {data?.rows.map((p, i) => (
                    <li key={`${p.staff_id}-${p.phone}-${i}`}>
                        <Card className="!p-4">
                            <div className="flex items-start gap-3">
                                <div className="flex-1 min-w-0">
                                    <p className="m-0 text-[16px] font-bold leading-snug">{p.name}</p>
                                    <p className={`m-0 text-[13px] ${MUTED}`}>{p.phone || 'No phone'}{p.place ? ` · ${p.place}` : ''}</p>
                                    <p className={`m-0 text-[12px] ${MUTED}`}>
                                        {dayText(p.day)} · by {p.agent}
                                        {p.source === 'registered' ? (p.has_account ? ' · has an account' : ' · no account yet') : ' · on outreach list'}
                                        {p.smartphone ? ` · smartphone ${p.smartphone}` : ''}
                                        {p.consent === false ? ' · did not agree to contact' : ''}
                                    </p>
                                </div>
                            </div>
                            {p.phone && (
                                <div className="grid grid-cols-2 gap-2 mt-3">
                                    <a href={`tel:+${intl(p.phone)}`} className="press min-h-[48px] rounded-[14px] inline-flex items-center justify-center gap-2 bg-brand text-white font-extrabold text-[15px] no-underline"><Phone size={18} /> Call</a>
                                    <a href={`https://wa.me/${intl(p.phone)}?text=${encodeURIComponent(`Hello ${p.name.split(' ')[0]}, this is Welile School of AI.`)}`} target="_blank" rel="noreferrer"
                                        className="press min-h-[48px] rounded-[14px] inline-flex items-center justify-center gap-2 bg-[#25D366] text-white font-extrabold text-[15px] no-underline"><MessageCircle size={18} /> WhatsApp</a>
                                </div>
                            )}
                        </Card>
                    </li>
                ))}
                {data && !busy && data.rows.length === 0 && <li className={`py-8 text-center text-sm ${MUTED}`}>Nobody here for this period or search.</li>}
            </ul>
        </div>
    );
};

export default AgentPeople;
