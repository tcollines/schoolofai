import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Link2, Loader2, PhoneCall, RefreshCw, Search, UserCheck, UserPlus, Users } from 'lucide-react';
import {
    addAgent, agentLink, agentState, isWaiting, linkMessage, loginMessage, makeStudentAgent, searchStudents, timeLabel,
    type NewAgentInfo, type StudentHit,
} from '../../../../lib/marketingAgents';
import { Avatar, BackBar, BigNumber, BigTile, CallButton, Card, CopyButton, Empty, ErrorBox, StateChip, WhatsAppButton } from './agentUi';
import AgentDetail from './AgentDetail';
import { PagedList } from '../../Pagination';
import { useAgentsData } from './useAgentsData';

type Screen = 'menu' | 'list' | 'add' | 'student' | 'followup' | 'links';
const SCREENS: Screen[] = ['list', 'add', 'student', 'followup', 'links'];
const inputCls = 'w-full min-h-[56px] rounded-[16px] border-2 border-stone-200 dark:border-slate-700 bg-white dark:bg-night-3 px-4 text-[17px] text-ink dark:text-white focus:outline-none focus:border-violet-600';
const labelCls = 'block mb-1.5 text-[15px] font-extrabold';

/** The Agents area of the Marketing desk. Five big buttons, one idea per screen. State lives in the URL (atab, agent). */
const MarketingAgents: React.FC = () => {
    const [params, setParams] = useSearchParams();
    const { agents, regs, loading, error, reload } = useAgentsData();

    const rawScreen = params.get('atab') || '';
    const screen: Screen = (SCREENS as string[]).includes(rawScreen) ? (rawScreen as Screen) : 'menu';
    const agentId = params.get('agent');

    const open = (s: Screen, agent?: string) => {
        const next = new URLSearchParams(params);
        next.set('tab', 'agents');
        if (s === 'menu') next.delete('atab'); else next.set('atab', s);
        if (agent) next.set('agent', agent); else next.delete('agent');
        setParams(next);
        window.scrollTo({ top: 0 });
    };
    const back = () => {
        if (agentId) open(screen === 'menu' ? 'list' : screen); else open('menu');
    };

    const sorted = useMemo(() => [...agents].sort((a, b) => Number(b.active) - Number(a.active) || (b.registered_7d || 0) - (a.registered_7d || 0) || (b.registered || 0) - (a.registered || 0) || a.name.localeCompare(b.name)), [agents]);
    const totals = useMemo(() => agents.reduce((t, a) => ({ today: t.today + (a.registered_today || 0), week: t.week + (a.registered_7d || 0), all: t.all + (a.registered || 0) }), { today: 0, week: 0, all: 0 }), [agents]);
    const waitingRegs = useMemo(() => regs.filter(isWaiting), [regs]);
    const activeCount = agents.filter(a => agentState(a) === 'active').length;

    const selected = agentId ? agents.find(a => a.id === agentId) : undefined;
    if (agentId && !selected && !loading) {
        return <div className="flex flex-col gap-3"><BackBar title="Agent" onBack={back} /><Empty>We could not find that agent.</Empty></div>;
    }
    if (selected) {
        return <AgentDetail agent={selected} regs={regs} onBack={back} onChanged={() => void reload(true)} />;
    }

    if (screen === 'menu') {
        return (
            <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3">
                    <h2 className="m-0 flex-1 text-[22px] font-extrabold tracking-[-0.01em]">Agents</h2>
                    <button type="button" onClick={() => void reload(true)} aria-label="Refresh" className="press w-14 h-14 rounded-[18px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer">
                        {loading ? <Loader2 size={22} className="animate-spin" /> : <RefreshCw size={22} />}
                    </button>
                </div>
                {error && <ErrorBox>{error}</ErrorBox>}
                <Card>
                    <div className="flex gap-2">
                        <BigNumber value={loading ? '...' : totals.today} label="Signed up today" />
                        <BigNumber value={loading ? '...' : totals.week} label="Last 7 days" />
                        <BigNumber value={loading ? '...' : totals.all} label="All time" />
                    </div>
                </Card>
                <div className="grid grid-cols-2 gap-3">
                    <BigTile title="My agents" sub={loading ? '' : `${activeCount} active`} icon={<Users size={28} />} badge={loading ? null : agents.length} onClick={() => open('list')} />
                    <BigTile title="Who to call" sub="Signed up, not started" icon={<PhoneCall size={28} />} tone="amber" badge={loading ? null : waitingRegs.length} onClick={() => open('followup')} />
                    <BigTile title="Add an agent" sub="New person" icon={<UserPlus size={28} />} tone="green" onClick={() => open('add')} />
                    <BigTile title="Make a student an agent" sub="Someone already learning" icon={<UserCheck size={28} />} tone="blue" onClick={() => open('student')} />
                </div>
                <BigTile title="Agent links" sub="Copy or send each agent's link" icon={<Link2 size={28} />} onClick={() => open('links')} />
            </div>
        );
    }

    if (screen === 'list') {
        return (
            <div className="flex flex-col gap-3">
                <BackBar title="My agents" onBack={back} />
                {error && <ErrorBox>{error}</ErrorBox>}
                {loading && agents.length === 0 && <Empty>Loading...</Empty>}
                {!loading && sorted.length === 0 && <Empty>No agents yet. Tap Back, then Add an agent.</Empty>}
                <PagedList items={sorted} className="flex flex-col gap-3">
                {a => (
                    <button key={a.id} type="button" onClick={() => open('list', a.id)} className="press text-left rounded-[22px] bg-white dark:bg-night-2 p-4 border-0 cursor-pointer text-ink dark:text-white">
                        <div className="flex items-center gap-3">
                            <Avatar name={a.name} state={agentState(a)} />
                            <div className="min-w-0 flex-1">
                                <p className="m-0 text-[18px] font-extrabold truncate">{a.name}</p>
                                <StateChip agent={a} />
                            </div>
                        </div>
                        <div className="flex gap-2 mt-3 pt-3 border-t border-stone-100 dark:border-night-3">
                            <BigNumber value={a.registered_today || 0} label="Today" />
                            <BigNumber value={a.registered_7d || 0} label="This week" />
                            <BigNumber value={a.registered || 0} label="All time" />
                        </div>
                    </button>
                )}
                </PagedList>
            </div>
        );
    }

    if (screen === 'add') return <AddAgent onBack={back} onDone={() => void reload(true)} />;
    if (screen === 'student') return <StudentToAgent onBack={back} onDone={() => void reload(true)} />;

    if (screen === 'followup') {
        const list = waitingRegs;
        return (
            <div className="flex flex-col gap-3">
                <BackBar title="Who to call" onBack={back} />
                <p className="m-0 text-[15px] text-[#6B6680] dark:text-slate-400">These people were signed up by an agent but have not opened their account yet. Call or message them.</p>
                {loading && regs.length === 0 && <Empty>Loading...</Empty>}
                {!loading && list.length === 0 && <Empty>Nobody to call right now. Well done!</Empty>}
                <PagedList items={list} className="flex flex-col gap-3">
                {r => (
                    <Card key={r.id}>
                        <p className="m-0 text-[18px] font-extrabold">{r.full_name}</p>
                        <p className="m-0 mt-0.5 text-[14px] text-[#6B6680] dark:text-slate-400">{timeLabel(r.created_at)} · by {r.field_officer}</p>
                        {r.phone
                            ? <div className="grid grid-cols-2 gap-3 mt-3"><CallButton phone={r.phone} /><WhatsAppButton phone={r.phone} text={`Hello ${r.full_name.split(' ')[0]}, you signed up for the free AI course at Welile School of AI. Can we help you start?`} /></div>
                            : <p className="m-0 mt-2 text-[14px] text-amber-700 dark:text-amber-400">No phone number saved.</p>}
                    </Card>
                )}
                </PagedList>
            </div>
        );
    }

    // links
    const withLinks = sorted.filter(a => a.slug);
    return (
        <div className="flex flex-col gap-3">
            <BackBar title="Agent links" onBack={back} />
            {loading && agents.length === 0 && <Empty>Loading...</Empty>}
            {!loading && withLinks.length === 0 && <Empty>No agent links yet.</Empty>}
            <PagedList items={withLinks} className="flex flex-col gap-3">
            {a => (
                <Card key={a.id}>
                    <div className="flex items-center gap-3 mb-3">
                        <Avatar name={a.name} state={agentState(a)} />
                        <p className="m-0 flex-1 min-w-0 text-[18px] font-extrabold truncate">{a.name}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <CopyButton text={agentLink(a.slug)} />
                        <WhatsAppButton phone={a.phone} text={linkMessage(a.name, agentLink(a.slug))} label="Send" />
                    </div>
                </Card>
            )}
            </PagedList>
        </div>
    );
};

const AddAgent: React.FC<{ onBack: () => void; onDone: () => void }> = ({ onBack, onDone }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [made, setMade] = useState<(NewAgentInfo & { phone: string }) | null>(null);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setBusy(true); setError(null);
        const res = await addAgent({ name, phone, email });
        setBusy(false);
        if (!res.ok || !res.data) { setError(res.error || 'Could not add this agent.'); return; }
        setMade({ ...res.data, phone });
        setName(''); setPhone(''); setEmail('');
        onDone();
    };

    if (made) {
        const link = made.slug ? agentLink(made.slug) : '';
        return (
            <div className="flex flex-col gap-3">
                <BackBar title="Add an agent" onBack={onBack} />
                <Card className="text-center">
                    <CheckCircle2 size={48} className="mx-auto text-emerald-600" />
                    <p className="m-0 mt-2 text-[20px] font-extrabold">{made.name} is added</p>
                    <p className="m-0 mt-1 text-[14px] text-[#6B6680] dark:text-slate-400">Agent code {made.code}</p>
                </Card>
                {link && (
                    <Card>
                        <p className="m-0 mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#6B6680] dark:text-slate-400">Their sign-up link</p>
                        <p className="m-0 mb-3 text-[14px] font-mono break-all">{link}</p>
                        <div className="grid grid-cols-2 gap-3">
                            <CopyButton text={link} />
                            <WhatsAppButton phone={made.phone} text={linkMessage(made.name, link)} label="Send link" />
                        </div>
                    </Card>
                )}
                {made.hasLogin && made.email && made.password && (
                    <Card>
                        <p className="m-0 mb-1 text-[16px] font-extrabold">Their sign-in details</p>
                        <p className="m-0 mb-3 text-[14px] text-[#6B6680] dark:text-slate-400">Send these once. They choose their own password the first time.</p>
                        <div className="grid grid-cols-2 gap-3">
                            <CopyButton text={loginMessage(made.name, made.email, made.password, made.code)} label="Copy details" />
                            <WhatsAppButton phone={made.phone} text={loginMessage(made.name, made.email, made.password, made.code)} label="Send details" />
                        </div>
                    </Card>
                )}
                <button type="button" onClick={() => setMade(null)} className="press min-h-[56px] rounded-[16px] bg-brand text-white text-[16px] font-extrabold border-0 cursor-pointer">Add another agent</button>
            </div>
        );
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-3">
            <BackBar title="Add an agent" onBack={onBack} />
            <Card className="flex flex-col gap-4">
                <div>
                    <label htmlFor="ag-name" className={labelCls}>Name</label>
                    <input id="ag-name" className={inputCls} value={name} onChange={e => setName(e.target.value)} placeholder="For example Sarah Nakato" autoComplete="off" required />
                </div>
                <div>
                    <label htmlFor="ag-phone" className={labelCls}>Phone number</label>
                    <input id="ag-phone" className={inputCls} type="tel" inputMode="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="07XX XXX XXX" />
                </div>
                <div>
                    <label htmlFor="ag-email" className={labelCls}>Email (only if they will sign in)</label>
                    <input id="ag-email" className={inputCls} type="email" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Leave empty for a link only" autoComplete="off" />
                    <p className="m-0 mt-1.5 text-[13px] text-[#6B6680] dark:text-slate-400">With an email the agent gets a login to register people. Without one they just get a personal link.</p>
                </div>
            </Card>
            {error && <ErrorBox>{error}</ErrorBox>}
            <button type="submit" disabled={busy} className="press min-h-[60px] rounded-[18px] bg-brand text-white text-[18px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60">
                {busy ? <><Loader2 size={22} className="animate-spin" /> Adding...</> : <><UserPlus size={22} /> Add agent</>}
            </button>
        </form>
    );
};

const StudentToAgent: React.FC<{ onBack: () => void; onDone: () => void }> = ({ onBack, onDone }) => {
    const [q, setQ] = useState('');
    const [hits, setHits] = useState<StudentHit[] | null>(null);
    const [searching, setSearching] = useState(false);
    const [busyId, setBusyId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState<{ name: string; slug: string; code: string; phone: string | null } | null>(null);

    const search = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null); setDone(null);
        if (q.trim().length < 2) { setError('Write at least 2 letters of the name, phone or email.'); return; }
        setSearching(true);
        const res = await searchStudents(q);
        setSearching(false);
        if (!res.ok) { setError(res.error || 'Search failed.'); setHits(null); return; }
        setHits(res.data || []);
    };

    const make = async (h: StudentHit) => {
        if (!window.confirm(`Make ${h.name || 'this student'} an agent?`)) return;
        setBusyId(h.id); setError(null);
        const res = await makeStudentAgent(h.id);
        setBusyId(null);
        if (!res.ok || !res.data) { setError(res.error || 'Could not make this student an agent.'); return; }
        setDone({ ...res.data, name: res.data.name || h.name, phone: h.phone });
        setHits(prev => (prev || []).map(x => (x.id === h.id ? { ...x, is_agent: true, agent_slug: res.data!.slug, agent_code: res.data!.code, agent_active: true } : x)));
        onDone();
    };

    const link = done?.slug ? agentLink(done.slug) : '';
    return (
        <div className="flex flex-col gap-3">
            <BackBar title="Make a student an agent" onBack={onBack} />
            <form onSubmit={search} className="flex flex-col gap-3">
                <label htmlFor="st-q" className={labelCls}>Find the student</label>
                <div className="relative">
                    <Search size={22} className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" />
                    <input id="st-q" className={`${inputCls} pl-12`} value={q} onChange={e => setQ(e.target.value)} placeholder="Name, phone or email" autoComplete="off" />
                </div>
                <button type="submit" disabled={searching} className="press min-h-[56px] rounded-[16px] bg-brand text-white text-[17px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60">
                    {searching ? <><Loader2 size={22} className="animate-spin" /> Searching...</> : <><Search size={22} /> Search</>}
                </button>
            </form>
            {error && <ErrorBox>{error}</ErrorBox>}
            {done && (
                <Card>
                    <div className="text-center">
                        <CheckCircle2 size={44} className="mx-auto text-emerald-600" />
                        <p className="m-0 mt-2 text-[19px] font-extrabold">{done.name} is now an agent</p>
                    </div>
                    {link && (
                        <div className="grid grid-cols-2 gap-3 mt-4">
                            <CopyButton text={link} />
                            <WhatsAppButton phone={done.phone} text={linkMessage(done.name, link)} label="Tell them" />
                        </div>
                    )}
                </Card>
            )}
            {hits && hits.length === 0 && <Empty>No student found. Try another spelling or number.</Empty>}
            {hits?.map(h => (
                <Card key={h.id}>
                    <div className="flex items-center gap-3">
                        <Avatar name={h.name || '?'} />
                        <div className="min-w-0 flex-1">
                            <p className="m-0 text-[17px] font-extrabold truncate">{h.name || '(no name)'}</p>
                            <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400 truncate">{[h.phone, h.email].filter(Boolean).join(' · ')}</p>
                        </div>
                    </div>
                    {h.is_agent
                        ? <p className="m-0 mt-3 inline-flex items-center gap-2 text-[15px] font-bold text-emerald-700 dark:text-emerald-300"><UserCheck size={20} /> Already an agent{h.agent_active === false ? ' (switched off)' : ''}</p>
                        : (
                            <button type="button" onClick={() => void make(h)} disabled={busyId === h.id} className="press mt-3 w-full min-h-[56px] rounded-[16px] bg-violet-700 text-white text-[16px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-60">
                                {busyId === h.id ? <><Loader2 size={20} className="animate-spin" /> Working...</> : <><UserCheck size={20} /> Make an agent</>}
                            </button>
                        )}
                </Card>
            ))}
        </div>
    );
};

export default MarketingAgents;
