import React, { useRef, useState } from 'react';
import { CheckCircle2, Loader2, Paperclip, X } from 'lucide-react';
import { useWorkspaceRole } from '../../../lib/workspace';
import { attachmentProblem, formatUgx, submitRequisition, uploadAttachment } from '../../../lib/requisitions';
import { card, errorBox, input, label, toNumber } from '../frontDeskUi';

interface Props {
    onSent?: () => void;
    onSeeMine?: () => void;
}

const RequisitionForm: React.FC<Props> = ({ onSent, onSeeMine }) => {
    const { role } = useWorkspaceRole();
    const fileRef = useRef<HTMLInputElement>(null);
    const [what, setWhat] = useState('');
    const [amount, setAmount] = useState('');
    const [why, setWhy] = useState('');
    const [file, setFile] = useState<File | null>(null);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [uploadFailed, setUploadFailed] = useState(false);
    const [sent, setSent] = useState<string | null>(null);

    const amt = toNumber(amount);
    const ready = what.trim().length > 0 && amt > 0 && why.trim().length > 0;

    const pick = (f: File | null) => {
        setUploadFailed(false);
        if (!f) { setFile(null); return; }
        const problem = attachmentProblem(f);
        if (problem) { setError(problem); setFile(null); if (fileRef.current) fileRef.current.value = ''; return; }
        setError(null);
        setFile(f);
    };

    const reset = () => {
        setWhat(''); setAmount(''); setWhy(''); setFile(null); setError(null); setUploadFailed(false); setSent(null);
        if (fileRef.current) fileRef.current.value = '';
    };

    /** withoutFile: the person chose to send even though the upload failed. */
    const send = async (withoutFile = false) => {
        if (!ready) { setError('Please fill in what you need, the amount and why.'); return; }
        setBusy(true); setError(null);
        let path: string | null = null;
        let name: string | null = null;
        if (file && !withoutFile) {
            const up = await uploadAttachment(file);
            if (!up.ok || !up.data) {
                setBusy(false); setUploadFailed(true);
                setError(`The file could not be uploaded${up.error ? ` (${up.error})` : ''}. You can try again, or send the request without it.`);
                return;
            }
            path = up.data.path; name = up.data.name;
        }
        const r = await submitRequisition(what.trim(), amt, why.trim(), path, name);
        setBusy(false);
        if (!r.ok) { setError(r.error || 'The request was not sent. Please try again.'); return; }
        setSent(r.data?.number || '');
        onSent?.();
    };

    if (sent !== null) {
        return (
            <div className={`${card} p-5 text-center border border-stone-100 dark:border-slate-800`}>
                <CheckCircle2 size={40} className="mx-auto text-emerald-500" />
                <h3 className="m-0 mt-2 text-lg font-bold">Sent{sent ? ` (${sent})` : ''}</h3>
                <p className="m-0 mt-2 text-base text-stone-700 dark:text-slate-200">
                    {role === 'finance'
                        ? 'It goes straight to the CEO. You will see every step under My requests.'
                        : 'It is now with Finance for review. You will see every step under My requests.'}
                </p>
                <div className="mt-4 flex flex-col gap-2">
                    {onSeeMine && (
                        <button type="button" onClick={onSeeMine} className="min-h-[56px] rounded-[14px] bg-brand px-4 text-base font-bold text-white">See my requests</button>
                    )}
                    <button type="button" onClick={reset} className="min-h-[56px] rounded-[14px] border border-stone-300 dark:border-slate-600 px-4 text-base font-bold">Make another request</button>
                </div>
            </div>
        );
    }

    return (
        <form
            className={`${card} p-4 border border-stone-100 dark:border-slate-800 flex flex-col gap-4`}
            onSubmit={e => { e.preventDefault(); void send(); }}
        >
            <div>
                <label className={label} htmlFor="req-what">What do you need?</label>
                <input id="req-what" className={input} value={what} maxLength={160} onChange={e => setWhat(e.target.value)} placeholder="For example: printer paper" />
            </div>

            <div>
                <label className={label} htmlFor="req-amount">Amount (UGX)</label>
                <input
                    id="req-amount"
                    className={input}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={amt > 0 ? amt.toLocaleString('en-US') : ''}
                    onChange={e => setAmount(e.target.value)}
                    placeholder="0"
                />
                {amt > 0 && <p className="m-0 mt-1 text-sm font-bold text-brand">{formatUgx(amt)}</p>}
            </div>

            <div>
                <label className={label} htmlFor="req-why">Why do you need it?</label>
                <textarea id="req-why" className={`${input} py-3 min-h-[110px]`} value={why} onChange={e => setWhy(e.target.value)} placeholder="A few words are enough" />
            </div>

            <div>
                <span className={label}>Attach a file (optional)</span>
                <input
                    ref={fileRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    className="hidden"
                    onChange={e => pick(e.target.files?.[0] || null)}
                />
                {file ? (
                    <div className="flex min-h-[56px] items-center justify-between gap-2 rounded-[12px] border border-stone-200 dark:border-slate-700 px-3">
                        <span className="flex min-w-0 items-center gap-2 text-sm font-bold"><Paperclip size={16} className="shrink-0" /><span className="truncate">{file.name}</span></span>
                        <button type="button" aria-label="Remove the file" onClick={() => { pick(null); if (fileRef.current) fileRef.current.value = ''; }} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                            <X size={18} />
                        </button>
                    </div>
                ) : (
                    <button type="button" onClick={() => fileRef.current?.click()} className="flex min-h-[56px] w-full items-center justify-center gap-2 rounded-[12px] border border-dashed border-stone-300 dark:border-slate-600 text-base font-bold text-stone-700 dark:text-slate-200">
                        <Paperclip size={18} /> Choose a file
                    </button>
                )}
                <p className="m-0 mt-1 text-xs text-stone-500 dark:text-slate-400">PDF, JPG or PNG, up to 5 MB.</p>
            </div>

            {error && <p className={errorBox}>{error}</p>}

            <button type="submit" disabled={busy || !ready} className="min-h-[56px] rounded-[14px] bg-brand px-4 text-base font-bold text-white disabled:opacity-50">
                {busy ? <Loader2 size={20} className="inline animate-spin" /> : 'Send request'}
            </button>
            {uploadFailed && (
                <button type="button" disabled={busy} onClick={() => void send(true)} className="min-h-[56px] rounded-[14px] border border-stone-300 dark:border-slate-600 px-4 text-base font-bold disabled:opacity-50">
                    Send without the file
                </button>
            )}
        </form>
    );
};

export default RequisitionForm;
