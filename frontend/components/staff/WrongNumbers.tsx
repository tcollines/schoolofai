import React, { useState } from 'react';
import { AlertTriangle, Check, Loader2, Pencil } from 'lucide-react';
import { PHONE_HELP, PHONE_PLACEHOLDER, ugPhone } from '../../src/lib/ugPhone';

/**
 * People whose phone number is wrong, each with a "Correct number" button. Only the number changes: the name and the date
 * the person was registered are shown but cannot be edited here.
 * Same component in frontend/components/staff and admin-portal/src/components/admin (only the import path differs); keep the two in step.
 */
export interface WrongNumber { id: string; name: string; phone: string; registered_on: string; reason?: string }

const dayText = (d: string) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '');

function WrongNumbers<T extends WrongNumber>({ items, title, onFix, onFixed, onRemove }: {
    items: T[]; title: string;
    onFix: (x: T, phone: string) => Promise<{ ok: boolean; message?: string }>;
    onFixed: () => void;
    onRemove?: (x: T) => void;
}) {
    const [open, setOpen] = useState<string | null>(null);
    const [phone, setPhone] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [done, setDone] = useState<string | null>(null);

    const start = (x: T) => { setOpen(x.id); setPhone(x.phone); setError(null); setDone(null); };
    const save = async (e: React.FormEvent, x: T) => {
        e.preventDefault();
        const clean = ugPhone(phone);
        if (!clean) return setError(PHONE_HELP);
        setBusy(true); setError(null);
        const r = await onFix(x, clean).catch(err => ({ ok: false, message: err instanceof Error ? err.message : undefined }));
        setBusy(false);
        if (!r.ok) return setError(r.message || 'Could not save the number. Please try again.');
        setOpen(null); setDone(`${x.name}: number corrected to ${clean}.`);
        onFixed();
    };

    if (!items.length && !done) return null;
    return (
        <section className="rounded-[22px] bg-white dark:bg-night-2 p-5" aria-label={title}>
            {items.length > 0 && <>
                <h2 className="m-0 text-[18px] font-extrabold flex items-center gap-2"><AlertTriangle size={18} className="text-amber-600 shrink-0" /> {title} ({items.length})</h2>
                <p className="m-0 mt-1 text-[13px] text-[#6B6680] dark:text-slate-400">A number is 256 and then 9 digits. Check with the person or the paper form. Only the number changes; the date they were registered stays the same.</p>
            </>}
            {done && <p role="status" className="m-0 mt-3 rounded-[14px] bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200 p-3 text-[14px] flex items-start gap-2"><Check size={16} className="shrink-0 mt-0.5" />{done}</p>}
            <ul className="m-0 mt-3 p-0 list-none flex flex-col gap-2">
                {items.map(x => (
                    <li key={x.id} className="rounded-[16px] bg-[#F6F4FB] dark:bg-night-3 p-3.5">
                        <div className="flex items-center gap-3">
                            <div className="flex-1 min-w-0">
                                <p className="m-0 text-[15px] font-bold break-words">{x.name}</p>
                                <p className="m-0 text-[13px] text-[#6B6680] dark:text-slate-400 break-words"><span className="font-semibold text-red-700 dark:text-red-300">{x.phone}</span>{x.registered_on ? <> · <span className="whitespace-nowrap">{dayText(x.registered_on)}</span></> : null}</p>
                            </div>
                            {open !== x.id && <button type="button" onClick={() => start(x)} className="press shrink-0 min-h-[44px] px-4 rounded-[14px] bg-brand text-white text-[13px] font-bold inline-flex items-center gap-2 border-0 cursor-pointer"><Pencil size={14} /> Correct number</button>}
                        </div>
                        {x.reason && <p className="m-0 mt-2 text-[13px] text-[#6B4A00] dark:text-amber-200">{x.reason}</p>}
                        {open === x.id && (
                            <form onSubmit={e => void save(e, x)} noValidate className="mt-3">
                                <label htmlFor={`wn-${x.id}`} className="block text-[13px] font-bold mb-1.5">Correct phone number</label>
                                <input id={`wn-${x.id}`} type="tel" inputMode="tel" autoFocus autoComplete="off" value={phone} onChange={e => setPhone(e.target.value)} placeholder={PHONE_PLACEHOLDER}
                                    className="w-full h-[50px] rounded-[14px] border-2 border-transparent bg-white dark:bg-night-2 px-4 text-[16px] focus:outline-none focus:border-brand" />
                                {error && <p role="alert" className="m-0 mt-2 text-sm text-red-600 flex items-start gap-2"><AlertTriangle size={16} className="mt-0.5 shrink-0" />{error}</p>}
                                <div className="flex gap-2 mt-3">
                                    <button type="submit" disabled={busy} className="press flex-1 min-h-[48px] rounded-[14px] bg-brand text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 border-0 cursor-pointer disabled:opacity-50">{busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Save number</button>
                                    <button type="button" onClick={() => setOpen(null)} disabled={busy} className="press min-h-[48px] px-4 rounded-[14px] bg-white dark:bg-night-2 text-[14px] font-bold border-0 cursor-pointer text-inherit">Cancel</button>
                                </div>
                            </form>
                        )}
                        {onRemove && open !== x.id && <button type="button" onClick={() => { if (window.confirm(`Remove ${x.name} from this phone? This registration was not saved to Welile.`)) onRemove(x); }} className="mt-2 bg-transparent border-0 p-0 min-h-[36px] text-[13px] font-bold underline cursor-pointer text-inherit">Remove from this phone</button>}
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default WrongNumbers;
