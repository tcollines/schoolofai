import React, { useMemo, useState } from 'react';
import { Loader2, Power } from 'lucide-react';
import { agentLink, isWaiting, linkMessage, setAgentActive, timeLabel, type Agent, type Registration } from '../../../../lib/marketingAgents';
import { Avatar, BackBar, BigNumber, CallButton, Card, CopyButton, ErrorBox, StateChip, WhatsAppButton } from './agentUi';

interface Props {
    agent: Agent;
    regs: Registration[];
    onBack: () => void;
    onChanged: () => void;
}

/** One agent: big numbers, their link, call and WhatsApp, their last sign-ups, and switch on or off. */
const AgentDetail: React.FC<Props> = ({ agent, regs, onBack, onChanged }) => {
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const link = agent.slug ? agentLink(agent.slug) : '';
    const mine = useMemo(() => regs.filter(r => r.staff_id === agent.id).slice(0, 10), [regs, agent.id]);

    const toggle = async () => {
        const next = !agent.active;
        if (!window.confirm(next ? `Switch ${agent.name} on again?` : `Switch ${agent.name} off? They will stop appearing as active.`)) return;
        setBusy(true); setError(null);
        const res = await setAgentActive(agent.id, next);
        setBusy(false);
        if (!res.ok) { setError(res.error || 'Could not change this agent.'); return; }
        onChanged();
    };

    return (
        <div className="flex flex-col gap-3">
            <BackBar title={agent.name} onBack={onBack} />
            <Card>
                <div className="flex items-center gap-3">
                    <Avatar name={agent.name} state={agent.active ? ((agent.registered_7d || 0) > 0 ? 'active' : 'quiet') : 'off'} size={56} />
                    <div className="min-w-0 flex-1">
                        <StateChip agent={agent} />
                        <p className="m-0 mt-1 text-[14px] text-[#6B6680] dark:text-slate-400 truncate">{agent.phone || 'No phone number'}</p>
                    </div>
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-stone-100 dark:border-night-3">
                    <BigNumber value={agent.registered_today || 0} label="Today" />
                    <BigNumber value={agent.registered_7d || 0} label="7 days" />
                    <BigNumber value={agent.registered || 0} label="All time" />
                </div>
                <div className="flex gap-2 mt-4 pt-4 border-t border-stone-100 dark:border-night-3">
                    <BigNumber value={agent.accounts || 0} label="Have an account" />
                    <BigNumber value={agent.waiting ?? Math.max(0, (agent.registered || 0) - (agent.accounts || 0))} label="Waiting to sign up" />
                </div>
            </Card>

            {agent.phone && (
                <div className="grid grid-cols-2 gap-3">
                    <CallButton phone={agent.phone} />
                    <WhatsAppButton phone={agent.phone} text={`Hello ${agent.name.split(' ')[0]}, `} />
                </div>
            )}

            {link && (
                <Card>
                    <p className="m-0 mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#6B6680] dark:text-slate-400">Sign-up link</p>
                    <p className="m-0 mb-3 text-[14px] font-mono break-all">{link}</p>
                    <div className="grid grid-cols-2 gap-3">
                        <CopyButton text={link} />
                        <WhatsAppButton phone={agent.phone} text={linkMessage(agent.name, link)} label="Send link" />
                    </div>
                </Card>
            )}

            <Card>
                <p className="m-0 mb-2 text-[13px] font-extrabold uppercase tracking-[0.06em] text-[#6B6680] dark:text-slate-400">Latest sign-ups</p>
                {mine.length === 0 && <p className="m-0 text-[15px] text-[#6B6680] dark:text-slate-400">No sign-ups to show yet.</p>}
                <div className="divide-y divide-stone-100 dark:divide-night-3">
                    {mine.map(r => (
                        <div key={r.id} className="flex items-center gap-3 py-3">
                            <span className={`w-3 h-3 rounded-full shrink-0 ${isWaiting(r) ? 'bg-amber-500' : 'bg-emerald-500'}`} aria-label={isWaiting(r) ? 'Waiting to sign up' : 'Account opened'} />
                            <div className="min-w-0 flex-1">
                                <p className="m-0 text-[16px] font-bold truncate">{r.full_name}</p>
                                <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400">{timeLabel(r.created_at)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {error && <ErrorBox>{error}</ErrorBox>}
            <button type="button" onClick={() => void toggle()} disabled={busy}
                className={`press min-h-[56px] rounded-[16px] text-[16px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer ${agent.active ? 'bg-stone-200 dark:bg-night-3 text-ink dark:text-white' : 'bg-emerald-600 text-white'}`}>
                {busy ? <Loader2 className="animate-spin" size={22} /> : <Power size={22} />} {agent.active ? 'Switch this agent off' : 'Switch this agent on'}
            </button>
        </div>
    );
};

export default AgentDetail;
