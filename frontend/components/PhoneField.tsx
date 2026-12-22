import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, ChevronDown, Search, X } from 'lucide-react';
import { fullPhone, phoneCountries, searchCountries, splitForeign, type PhoneCountry } from '../src/lib/ugPhone';

/**
 * A phone box with the country in front of it. Uganda (+256) is chosen every time; the country button opens a list that can be
 * searched by name or code. The value stays one piece of text: what was typed for Uganda, or +<code><number> for another country
 * (see ugPhone.ts), so it can be saved, queued offline or sent like any other text.
 * Same component in frontend/components and admin-portal/src/components (only the import path differs); keep the two in step.
 */
const UG = (): PhoneCountry => phoneCountries()[0];
const read = (value: string): { country: PhoneCountry; text: string } => {
    const f = splitForeign(value);
    if (f) return { country: f.country, text: f.rest };
    const full = value.replace(/[\s-]/g, '').match(/^256(\d{9})$/);
    return { country: UG(), text: full ? full[1] : value };
};
const write = (c: PhoneCountry, text: string): string => {
    const t = text.trim();
    if (c.iso === 'UG' || !t) return text;
    // the country code typed again in front of the number (254712... with Kenya chosen) is not added twice
    return !fullPhone(`+${c.code}${t}`) && t.startsWith(c.code) && fullPhone(`+${t}`) ? `+${t}` : `+${c.code}${t}`;
};

export interface PhoneFieldProps {
    value: string; onChange: (value: string) => void;
    /** The look of the box; the country button gets the same. */
    className?: string;
    id?: string; ariaLabel?: string; placeholder?: string; disabled?: boolean; required?: boolean; autoFocus?: boolean; autoComplete?: string;
    onBlur?: () => void; enterKeyHint?: 'next' | 'done';
}

const PhoneField: React.FC<PhoneFieldProps> = ({ value, onChange, className = '', id, ariaLabel, placeholder, disabled, required, autoFocus, autoComplete = 'off', onBlur, enterKeyHint }) => {
    const [country, setCountry] = useState<PhoneCountry>(() => read(value || '').country);
    const [text, setText] = useState(() => read(value || '').text);
    const [open, setOpen] = useState(false);
    const [switched, setSwitched] = useState(false);
    const sent = useRef(value || '');
    const box = useRef<HTMLInputElement>(null);

    // the form changed the value itself (cleared after saving, or filled in): start again from it, with Uganda when it is empty
    useEffect(() => {
        if ((value || '') === sent.current) return;
        sent.current = value || '';
        const r = read(value || '');
        setCountry(r.country); setText(r.text); setSwitched(false);
    }, [value]);

    const emit = (c: PhoneCountry, t: string) => { setCountry(c); setText(t); const v = write(c, t); sent.current = v; onChange(v); };
    const typed = (t: string) => {
        // + and the code of another country: move the country button to it, where the person can see it
        const f = t.trim().startsWith('+') ? splitForeign(t) : null;
        if (f && f.country.code !== country.code) { setSwitched(true); return emit(f.country, f.rest); }
        if (f && country.iso !== 'UG') return emit(country, f.rest);
        emit(country, t);
    };
    const pick = (c: PhoneCountry) => { setOpen(false); setSwitched(false); emit(c, text); setTimeout(() => box.current?.focus(), 0); };

    return (
        <div>
            <div className="flex gap-2">
                <button type="button" disabled={disabled} onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={`Country: ${country.name} +${country.code}. Change country`}
                    className={`${className} !w-auto !px-3 shrink-0 inline-flex items-center justify-center gap-1 font-bold cursor-pointer text-inherit disabled:opacity-50`}>
                    +{country.code}<ChevronDown size={16} className="opacity-60" aria-hidden />
                </button>
                <input ref={box} id={id} type="tel" inputMode="tel" value={text} onChange={e => typed(e.target.value)} onBlur={onBlur} disabled={disabled} required={required} autoFocus={autoFocus}
                    autoComplete={autoComplete} enterKeyHint={enterKeyHint} aria-label={ariaLabel} placeholder={placeholder || (country.iso === 'UG' ? '7XX XXX XXX' : 'Phone number')} className={`${className} flex-1 min-w-0`} />
            </div>
            {country.iso !== 'UG' && <p role={switched ? 'status' : undefined} className="m-0 mt-1.5 text-[13px] text-[#6B6680] dark:text-slate-400">{switched ? `Country changed to ${country.name}.` : `Country: ${country.name}`}</p>}
            {open && createPortal(<CountryList current={country} onPick={pick} onClose={() => { setOpen(false); box.current?.focus(); }} />, document.body)}
        </div>
    );
};

const CountryList: React.FC<{ current: PhoneCountry; onPick: (c: PhoneCountry) => void; onClose: () => void }> = ({ current, onPick, onClose }) => {
    const [q, setQ] = useState('');
    const list = useMemo(() => searchCountries(q), [q]);
    return (
        // a click or key in this list must not reach the form or the sheet that the phone box is in
        <div className="fixed inset-0 z-[300] flex items-end sm:items-center justify-center bg-black/50 text-ink dark:text-white" role="dialog" aria-modal="true" aria-label="Choose a country"
            onClick={e => { e.stopPropagation(); if (e.target === e.currentTarget) onClose(); }} onKeyDown={e => { e.stopPropagation(); if (e.key === 'Escape') onClose(); }}>
            <div className="w-full sm:max-w-[420px] h-[80vh] sm:h-[560px] max-h-full rounded-t-[24px] sm:rounded-[24px] bg-white dark:bg-night-2 flex flex-col overflow-hidden">
                <div className="p-4 pb-3">
                    <div className="flex items-center justify-between gap-3 mb-3">
                        <p className="m-0 text-[18px] font-extrabold">Choose a country</p>
                        <button type="button" onClick={onClose} aria-label="Close" className="w-11 h-11 rounded-[14px] bg-[#F6F4FB] dark:bg-night-3 inline-flex items-center justify-center border-0 cursor-pointer text-inherit"><X size={18} /></button>
                    </div>
                    <div className="relative">
                        <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 opacity-50" aria-hidden />
                        <input value={q} onChange={e => setQ(e.target.value)} autoFocus autoComplete="off" aria-label="Search for a country" placeholder="Search name or code, e.g. Kenya or 254"
                            onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); if (q.trim() && list[0]) onPick(list[0]); } }}
                            className="w-full h-[50px] rounded-[14px] border-2 border-transparent bg-[#F6F4FB] dark:bg-night-3 pl-11 pr-4 text-[16px] focus:outline-none focus:border-brand" />
                    </div>
                </div>
                <ul className="m-0 p-0 pb-6 list-none flex-1 overflow-y-auto overscroll-contain">
                    {list.map(c => (
                        <li key={c.iso}>
                            <button type="button" onClick={() => onPick(c)} aria-pressed={c.iso === current.iso}
                                className={`w-full min-h-[50px] px-5 flex items-center gap-3 text-left border-0 cursor-pointer text-[16px] text-inherit ${c.iso === current.iso ? 'bg-[#EFEAFB] dark:bg-night-3 font-bold' : 'bg-transparent'}`}>
                                <span className="flex-1 min-w-0">{c.name}</span>
                                <span className="text-[#6B6680] dark:text-slate-400 tabular-nums">+{c.code}</span>
                                {c.iso === current.iso && <Check size={17} className="text-brand dark:text-violet-300 shrink-0" aria-hidden />}
                            </button>
                        </li>
                    ))}
                    {!list.length && <li className="px-5 py-6 text-center text-[15px] text-[#6B6680] dark:text-slate-400">No country found. Try another name or code.</li>}
                </ul>
            </div>
        </div>
    );
};

export default PhoneField;
