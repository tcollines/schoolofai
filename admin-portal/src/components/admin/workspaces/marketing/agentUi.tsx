import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { callUrl, whatsappUrl, type Agent, agentState } from '../../../../lib/marketingAgents';
import { useWorkspaceRole } from '../../../../lib/workspace';

/** Small building blocks for the Marketing agents screens: big, icon-led, phone first. */

export const BackBar: React.FC<{ title: string; onBack: () => void }> = ({ title, onBack }) => (
    <div className="flex items-center gap-3 mb-3">
        <button type="button" onClick={onBack} aria-label="Back" className="press shrink-0 w-14 h-14 rounded-[18px] bg-white dark:bg-night-2 text-brand dark:text-violet-300 inline-flex items-center justify-center border-0 cursor-pointer">
            <ArrowLeft size={26} />
        </button>
        <h2 className="m-0 flex-1 min-w-0 text-[22px] font-extrabold tracking-[-0.01em]">{title}</h2>
    </div>
);

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
    <div className={`rounded-[22px] bg-white dark:bg-night-2 p-4 ${className}`}>{children}</div>
);

export const Avatar: React.FC<{ name: string; state?: 'active' | 'quiet' | 'off'; size?: number }> = ({ name, state, size = 48 }) => {
    const dot = state === 'active' ? 'bg-emerald-500' : state === 'quiet' ? 'bg-amber-500' : state === 'off' ? 'bg-stone-400' : '';
    return (
        <span className="relative shrink-0 inline-flex items-center justify-center rounded-full bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300 font-extrabold" style={{ width: size, height: size, fontSize: size * 0.4 }}>
            {(name.trim()[0] || '?').toUpperCase()}
            {state && <span className={`absolute -right-0.5 -bottom-0.5 w-4 h-4 rounded-full border-2 border-white dark:border-night-2 ${dot}`} />}
        </span>
    );
};

export const StateChip: React.FC<{ agent: Agent }> = ({ agent }) => {
    const s = agentState(agent);
    const cls = s === 'active' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300' : s === 'quiet' ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300' : 'bg-stone-200 text-stone-700 dark:bg-slate-800 dark:text-slate-300';
    return <span className={`inline-block text-[12px] font-bold px-2.5 py-0.5 rounded-full ${cls}`}>{s === 'active' ? 'Active' : s === 'quiet' ? 'Quiet this week' : 'Switched off'}</span>;
};

export const BigNumber: React.FC<{ value: React.ReactNode; label: string }> = ({ value, label }) => (
    <div className="flex-1 min-w-0 text-center">
        <span className="block text-[30px] leading-none font-extrabold tracking-[-0.02em]">{value}</span>
        <span className="block mt-1 text-[12px] font-semibold text-[#6B6680] dark:text-slate-400">{label}</span>
    </div>
);

/** Copy button that shows a green tick for two seconds. */
export const CopyButton: React.FC<{ text: string; label?: string; className?: string }> = ({ text, label = 'Copy link', className = '' }) => {
    const [done, setDone] = useState(false);
    const copy = async () => {
        try { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 2000); } catch { /* clipboard blocked */ }
    };
    return (
        <button type="button" onClick={() => void copy()} className={`press min-h-[56px] px-4 rounded-[16px] text-[16px] font-extrabold inline-flex items-center justify-center gap-2 border-0 cursor-pointer ${done ? 'bg-emerald-600 text-white' : 'bg-brand-soft dark:bg-night-3 text-brand dark:text-violet-300'} ${className}`}>
            {done ? <><Check size={22} /> Copied</> : <><Copy size={22} /> {label}</>}
        </button>
    );
};

export const WhatsAppButton: React.FC<{ phone?: string | null; text?: string; label?: string; className?: string }> = ({ phone, text, label = 'WhatsApp', className = '' }) => (
    <a href={whatsappUrl(phone, text)} target="_blank" rel="noreferrer" className={`press min-h-[56px] px-4 rounded-[16px] text-[16px] font-extrabold inline-flex items-center justify-center gap-2 bg-[#25D366] text-white no-underline ${className}`}>
        <MessageCircle size={22} /> {label}
    </a>
);

export const CallButton: React.FC<{ phone?: string | null; className?: string }> = ({ phone, className = '' }) => (
    <a href={callUrl(phone)} className={`press min-h-[56px] px-4 rounded-[16px] text-[16px] font-extrabold inline-flex items-center justify-center gap-2 bg-brand text-white no-underline ${className}`}>
        <Phone size={22} /> Call
    </a>
);

export const BigTile: React.FC<{ title: string; sub?: string; icon: React.ReactNode; badge?: React.ReactNode; tone?: 'violet' | 'green' | 'amber' | 'blue'; onClick: () => void }> = ({ title, sub, icon, badge, tone = 'violet', onClick }) => {
    const tones = { violet: 'bg-violet-100 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300', green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300', amber: 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300', blue: 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300' };
    return (
        <button type="button" onClick={onClick} className="press relative text-left rounded-[22px] bg-white dark:bg-night-2 p-4 min-h-[132px] flex flex-col gap-3 border-0 cursor-pointer text-ink dark:text-white">
            <span className={`w-14 h-14 rounded-[18px] inline-flex items-center justify-center ${tones[tone]}`}>{icon}</span>
            <span>
                <span className="block text-[18px] leading-tight font-extrabold">{title}</span>
                {sub && <span className="block mt-0.5 text-[13px] text-[#6B6680] dark:text-slate-400">{sub}</span>}
            </span>
            {badge !== undefined && badge !== null && <span className="absolute top-3 right-3 min-w-[28px] h-7 px-2 rounded-full bg-brand text-white text-[14px] font-extrabold inline-flex items-center justify-center">{badge}</span>}
        </button>
    );
};

export const ErrorBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p role="alert" className="m-0 rounded-[16px] bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 px-4 py-3 text-[15px] font-semibold">{children}</p>
);

export const Empty: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <p className="m-0 rounded-[22px] bg-white dark:bg-night-2 p-6 text-center text-[16px] text-[#6B6680] dark:text-slate-400">{children}</p>
);

/** Marketing's own view lists 100 people a page; everyone else who sees these screens (the COO) keeps 10. */
export const useDeskPageSize = (): number => (useWorkspaceRole().role === 'marketing' ? 100 : 10);
