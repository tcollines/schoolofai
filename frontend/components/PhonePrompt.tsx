import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Loader2, Phone } from 'lucide-react';
import { supabase } from '../src/lib/supabaseClient';
import { PHONE_HELP, PHONE_PLACEHOLDER, ugPhone } from '../src/lib/ugPhone';

/**
 * Asks a signed-in student or agent for their phone number when we have none, or a wrong one. The database decides
 * (my_phone_status looks everywhere the person may already have given a good number), so nobody is asked twice.
 * "Later" hides it until the next time they open Welile.
 */
const PhonePrompt: React.FC<{ session: any }> = ({ session }) => {
    const uid: string | undefined = session?.user?.id;
    const mustChange = session?.user?.user_metadata?.must_change_password === true;   // their own password comes first
    const { pathname } = useLocation();
    const away = /^\/(onboarding|continue|login|signup|join|reset)/.test(pathname);
    const [ask, setAsk] = useState<null | 'missing' | 'wrong'>(null);
    const [phone, setPhone] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const key = `welile_phone_later_${uid}`;

    useEffect(() => {
        setAsk(null);
        if (!uid || mustChange || away) return;
        try { if (sessionStorage.getItem(key)) return; } catch { /* ignore */ }
        let live = true;
        supabase.rpc('my_phone_status').then(({ data }) => {
            const d = data as { ask?: boolean; reason?: 'missing' | 'wrong'; phone?: string } | null;
            if (live && d?.ask) { setAsk(d.reason || 'missing'); setPhone(d.phone || ''); }
        }, () => undefined);
        return () => { live = false; };
    }, [uid, mustChange, away]); // eslint-disable-line react-hooks/exhaustive-deps

    if (!uid || !ask || away) return null;

    const close = () => { try { sessionStorage.setItem(key, '1'); } catch { /* ignore */ } setAsk(null); };
    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        const clean = ugPhone(phone);
        if (!clean) return setError(PHONE_HELP);
        setBusy(true); setError(null);
        const { data, error: err } = await supabase.rpc('save_my_phone', { p_phone: clean });
        setBusy(false);
        const d = data as { ok?: boolean; message?: string } | null;
        if (err || !d?.ok) return setError(d?.message || 'Could not save your number. Please try again.');
        close();
    };

    return (
        <div className="fixed inset-0 z-[105] flex items-center justify-center bg-black/60 p-4" role="dialog" aria-modal="true" aria-labelledby="phone-prompt-title">
            <form onSubmit={save} noValidate className="bg-white dark:bg-slate-900 text-ink dark:text-slate-100 rounded-[22px] shadow-2xl p-6 max-w-sm w-full space-y-4">
                <div className="w-12 h-12 rounded-[14px] bg-violet-100 dark:bg-violet-950/60 text-violet-800 dark:text-violet-300 flex items-center justify-center"><Phone size={24} /></div>
                <div>
                    <p id="phone-prompt-title" className="m-0 text-lg font-semibold">{ask === 'wrong' ? 'Please correct your phone number' : 'What is your phone number?'}</p>
                    <p className="m-0 mt-1 text-[15px] text-stone-600 dark:text-slate-300">{ask === 'wrong' ? 'The number we have for you is not complete, so Welile cannot reach you.' : 'Welile uses it to reach you about your classes.'}</p>
                </div>
                <div>
                    <label htmlFor="my-phone" className="block text-[13px] font-bold mb-1.5">Phone number</label>
                    <input id="my-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder={PHONE_PLACEHOLDER} className="w-full rounded-[14px] bg-stone-100 dark:bg-slate-950 px-4 py-3 text-base" />
                    {error && <p role="alert" className="m-0 mt-2 text-sm text-red-600">{error}</p>}
                </div>
                <div className="flex gap-2">
                    <button type="button" onClick={close} disabled={busy} className="min-h-[48px] px-5 rounded-[14px] bg-stone-100 dark:bg-slate-800 font-semibold">Later</button>
                    <button type="submit" disabled={busy} className="flex-1 min-h-[48px] rounded-[14px] bg-violet-700 hover:bg-brand-mid text-white font-semibold disabled:opacity-60 inline-flex items-center justify-center gap-2">{busy && <Loader2 size={16} className="animate-spin" />} Save number</button>
                </div>
            </form>
        </div>
    );
};

export default PhonePrompt;
