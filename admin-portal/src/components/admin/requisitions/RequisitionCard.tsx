import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Paperclip } from 'lucide-react';
import type { WorkspaceRole } from '../../../lib/workspace';
import {
    ReqStatus, Requisition, STAGE, TONE_CLASS, approveRequisition, attachmentUrl, cancelRequisition,
    formatUgx, markRequisitionPaid, reviewRequisition,
} from '../../../lib/requisitions';
import { card, errorBox, input, label } from '../frontDeskUi';

type Mode = 'accept' | 'decline' | 'approve' | 'reject' | 'paid' | 'cancel';
type Dot = 'done' | 'current' | 'stopped' | 'cancelled' | 'todo';

const STEPS = ['Sent', 'Finance', 'CEO', 'Paid'];

/** Where the request is, one dot per step. A decline or cancel shows as a red or grey stop. */
function progress(s: ReqStatus): Dot[] {
    switch (s) {
        case 'submitted': return ['done', 'current', 'todo', 'todo'];
        case 'awaiting_ceo': return ['done', 'done', 'current', 'todo'];
        case 'approved': return ['done', 'done', 'done', 'current'];
        case 'paid': return ['done', 'done', 'done', 'done'];
        case 'declined_review': return ['done', 'stopped', 'todo', 'todo'];
        case 'declined_ceo': return ['done', 'done', 'stopped', 'todo'];
        default: return ['cancelled', 'todo', 'todo', 'todo'];
    }
}

const dotClass: Record<Dot, string> = {
    done: 'bg-emerald-500 text-white',
    current: 'bg-brand text-white ring-4 ring-violet-200 dark:ring-violet-900/60',
    stopped: 'bg-red-500 text-white',
    cancelled: 'bg-stone-400 text-white',
    todo: 'bg-stone-200 dark:bg-slate-700 text-stone-500 dark:text-slate-400',
};

const when = (d?: string | null) => (d ? new Date(d).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Kampala' }) : '');
const day = (d?: string | null) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Africa/Kampala' }) : '');

const ACTION_WORDS: Record<string, string> = {
    submitted: 'Sent the request', accepted: 'Finance accepted it', declined: 'Declined', approved: 'The CEO approved it',
    paid: 'Finance paid it', cancelled: 'Cancelled the request', review_accepted: 'Finance accepted it', review_declined: 'Finance declined it',
    ceo_approved: 'The CEO approved it', ceo_declined: 'The CEO declined it', review_skipped: 'Sent straight to the CEO',
};
const actionText = (a: string) => ACTION_WORDS[a] || a.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase());

interface Props {
    req: Requisition;
    role: WorkspaceRole | null;
    /** The signed-in person's user id, used to show Cancel to the person who sent it. */
    meId?: string | null;
    onChanged?: () => void;
}

const RequisitionCard: React.FC<Props> = ({ req, role, meId, onChanged }) => {
    const [open, setOpen] = useState(false);
    const [mode, setMode] = useState<Mode | null>(null);
    const [note, setNote] = useState('');
    const [reference, setReference] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fileBusy, setFileBusy] = useState(false);

    const stage = STAGE[req.status];
    const dots = progress(req.status);
    const isFinance = role === 'finance';
    const isCeo = role === 'ceo';
    const mine = !!meId && req.requester_id === meId;

    const canReview = isFinance && req.status === 'submitted' && !mine;
    const canApprove = isCeo && req.status === 'awaiting_ceo';
    const canPay = isFinance && req.status === 'approved';
    const canCancel = mine && req.status === 'submitted';

    const start = (m: Mode) => { setMode(m); setNote(''); setReference(''); setError(null); };
    const stop = () => { setMode(null); setError(null); };

    const needsNote = mode === 'decline' || mode === 'reject';

    const confirm = async () => {
        if (!mode) return;
        if (needsNote && !note.trim()) { setError('Please write a short reason. The person who asked will see it.'); return; }
        setBusy(true); setError(null);
        const r =
            mode === 'accept' ? await reviewRequisition(req.id, true, note)
                : mode === 'decline' ? await reviewRequisition(req.id, false, note)
                    : mode === 'approve' ? await approveRequisition(req.id, true, note)
                        : mode === 'reject' ? await approveRequisition(req.id, false, note)
                            : mode === 'paid' ? await markRequisitionPaid(req.id, note, reference)
                                : await cancelRequisition(req.id);
        setBusy(false);
        if (!r.ok) { setError(r.error || 'That did not work. Please try again.'); return; }
        setMode(null);
        onChanged?.();
    };

    const openFile = async () => {
        if (!req.attachment_path) return;
        setFileBusy(true); setError(null);
        const r = await attachmentUrl(req.attachment_path);
        setFileBusy(false);
        if (!r.ok || !r.data) { setError(r.error || 'The file could not be opened.'); return; }
        window.open(r.data, '_blank', 'noopener');
    };

    const question: Record<Mode, string> = {
        accept: 'Accept this request and send it to the CEO?',
        decline: 'Decline this request? It will stop here.',
        approve: 'Approve this request? It will go to Finance to be paid.',
        reject: 'Decline this request? It will stop here.',
        paid: 'Have you paid this? It will be marked as paid and finished.',
        cancel: 'Cancel your request? It will stop here.',
    };

    const btnMain = 'min-h-[56px] flex-1 rounded-[14px] px-4 text-base font-bold disabled:opacity-60';
    const btnGo = `${btnMain} bg-brand text-white`;
    const btnNo = `${btnMain} border border-red-300 dark:border-red-800 text-red-700 dark:text-red-300 bg-white dark:bg-night-2`;
    const btnPlain = `${btnMain} border border-stone-300 dark:border-slate-600 text-stone-800 dark:text-slate-100 bg-white dark:bg-night-2`;

    const events = req.events || [];

    return (
        <article className={`${card} p-3.5 border border-stone-100 dark:border-slate-800`}>
            <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                    <p className="m-0 text-xs font-bold text-stone-500 dark:text-slate-400">{req.number}</p>
                    <h3 className="m-0 mt-0.5 text-base font-bold break-words">{req.what}</h3>
                    <p className="m-0 mt-0.5 text-sm text-stone-600 dark:text-slate-300">
                        {req.requester_name || 'Someone'} · {day(req.created_at)}
                    </p>
                </div>
                <p className="m-0 shrink-0 text-right text-base font-extrabold text-brand">{formatUgx(req.amount_ugx)}</p>
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${TONE_CLASS[stage.tone]}`}>{stage.label}</span>
            </div>
            {/* actions */}
            {!mode && (canReview || canApprove || canPay) && (
                <div className="mt-4 flex flex-wrap gap-2">
                    {canReview && (<>
                        <button type="button" className={btnGo} onClick={() => start('accept')}>Accept</button>
                        <button type="button" className={btnNo} onClick={() => start('decline')}>Decline</button>
                    </>)}
                    {canApprove && (<>
                        <button type="button" className={btnGo} onClick={() => start('approve')}>Approve</button>
                        <button type="button" className={btnNo} onClick={() => start('reject')}>Decline</button>
                    </>)}
                    {canPay && <button type="button" className={btnGo} onClick={() => start('paid')}>I have paid</button>}
                </div>
            )}

            {mode && (
                <div className="mt-4 rounded-[16px] bg-stone-50 dark:bg-slate-900 border border-stone-200 dark:border-slate-700 p-3">
                    <p className="m-0 text-base font-bold">{question[mode]}</p>
                    {(mode === 'accept' || mode === 'approve' || mode === 'paid' || needsNote) && (
                        <div className="mt-3">
                            <label className={label} htmlFor={`note-${req.id}`}>
                                {needsNote ? 'Reason (required)' : mode === 'paid' ? 'Payment note (optional)' : 'Note (optional)'}
                            </label>
                            <textarea
                                id={`note-${req.id}`}
                                className={`${input} py-3 min-h-[88px]`}
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                placeholder={needsNote ? 'Why is it declined?' : mode === 'paid' ? 'For example: paid by mobile money' : ''}
                            />
                        </div>
                    )}
                    {mode === 'paid' && (
                        <div className="mt-3">
                            <label className={label} htmlFor={`ref-${req.id}`}>Payment reference (optional)</label>
                            <input id={`ref-${req.id}`} className={input} value={reference} onChange={e => setReference(e.target.value)} placeholder="Receipt or transaction number" />
                        </div>
                    )}
                    {error && <p className={`${errorBox} mt-3`}>{error}</p>}
                    <div className="mt-3 flex gap-2">
                        <button type="button" className={btnGo} disabled={busy} onClick={() => void confirm()}>
                            {busy ? <Loader2 size={18} className="inline animate-spin" /> : 'Yes, continue'}
                        </button>
                        <button type="button" className={btnPlain} disabled={busy} onClick={stop}>Go back</button>
                    </div>
                </div>
            )}

            {!mode && error && <p className={`${errorBox} mt-3`}>{error}</p>}

            <button
                type="button"
                onClick={() => setOpen(o => !o)}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center gap-1 rounded-[12px] text-sm font-bold text-brand"
                aria-expanded={open}
            >
                {open ? 'View less' : 'View more'} {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>

            {open && (
                <div className="mt-1 border-t border-stone-100 dark:border-slate-800 pt-3">
            <p className="m-0 mt-0 text-sm text-stone-600 dark:text-slate-300">{stage.next}</p>

            {/* progress strip */}
            <ol className="m-0 mt-3 mb-3 p-0 list-none grid grid-cols-4 gap-1" aria-label="Progress">
                {STEPS.map((s, i) => (
                    <li key={s} className="flex flex-col items-center gap-1 text-center">
                        <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${dotClass[dots[i]]}`}>
                            {dots[i] === 'done' ? '✓' : dots[i] === 'stopped' || dots[i] === 'cancelled' ? '✕' : i + 1}
                        </span>
                        <span className="text-[11px] font-semibold text-stone-600 dark:text-slate-300">{s}</span>
                    </li>
                ))}
            </ol>

                    {canCancel && !mode && <button type="button" className={`${btnPlain} mt-3 w-full`} onClick={() => start('cancel')}>Cancel my request</button>}
                    <p className={label}>Why it is needed</p>
                    <p className="m-0 whitespace-pre-wrap text-sm break-words">{req.why}</p>

                    {req.attachment_path && (
                        <button type="button" onClick={() => void openFile()} disabled={fileBusy}
                            className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-[12px] border border-stone-300 dark:border-slate-600 px-3 text-sm font-bold">
                            {fileBusy ? <Loader2 size={16} className="animate-spin" /> : <Paperclip size={16} />}
                            <span className="break-all text-left">{req.attachment_name || 'Open the attachment'}</span>
                        </button>
                    )}

                    {(req.payment_reference || req.payment_note) && req.status === 'paid' && (
                        <p className="m-0 mt-3 text-sm">
                            <span className="font-bold">Paid{req.payer_name ? ` by ${req.payer_name}` : ''}{req.paid_at ? ` on ${day(req.paid_at)}` : ''}.</span>
                            {req.payment_reference ? ` Reference: ${req.payment_reference}.` : ''}
                            {req.payment_note ? ` ${req.payment_note}` : ''}
                        </p>
                    )}

                    <p className={`${label} mt-4`}>What has happened</p>
                    {events.length === 0 ? (
                        <p className="m-0 text-sm text-stone-500 dark:text-slate-400">Nothing yet.</p>
                    ) : (
                        <ol className="m-0 p-0 list-none flex flex-col gap-3">
                            {events.map((ev, i) => (
                                <li key={`${ev.at}-${i}`} className="border-l-2 border-violet-300 dark:border-violet-700 pl-3">
                                    <p className="m-0 text-sm font-bold">{actionText(ev.action)}</p>
                                    <p className="m-0 text-xs text-stone-500 dark:text-slate-400">{ev.actor_name || 'Someone'} · {when(ev.at)}</p>
                                    {ev.note && <p className="m-0 mt-1 text-sm whitespace-pre-wrap break-words">{ev.note}</p>}
                                </li>
                            ))}
                        </ol>
                    )}
                </div>
            )}
        </article>
    );
};

export default RequisitionCard;
