import { getCountries, getCountryCallingCode, parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js/min';

/**
 * The one phone rule for the whole app.
 *   Uganda (the default): stored as 256 and 9 digits (256772123456). People may type 0772 123 456, 772 123 456, +256 772 123 456
 *   or 256 772 123 456, with spaces or dashes.
 *   Another country, only when it was chosen in the country list (PhoneField): it must be a valid number of that country.
 * While it is being typed, sent or waiting offline, a foreign number always starts with + and its country code (+254712345678).
 * That + is what says "this country was chosen on purpose": digits without it are treated as a Uganda number and refused.
 * The database applies the same rule and stores the digits without the + (functions _ug_phone and _in_phone).
 * Same file in frontend/src/lib and admin-portal/src/lib; keep the two in step.
 */
export const PHONE_HELP = 'Enter a Uganda phone number: 256 and then 9 digits, for example 256772123456. You can also type it as 0772123456. For another country, choose the country first.';

const strip = (raw: unknown): string => String(raw ?? '').replace(/[\s\u00A0\u2010-\u2015\u2212()-]/g, '');

/** A full Uganda number as we store it, or null. */
export function ugPhone(raw: unknown): string | null {
    const s = strip(raw);
    return /^(\+?256|0)[1-9]\d{8}$/.test(s) || /^7\d{8}$/.test(s) ? `256${s.slice(-9)}` : null;
}

/** The number to send: 256772123456 for Uganda, +254712345678 for a country that was chosen. Null when it is not right. */
export function fullPhone(raw: unknown): string | null {
    const ug = ugPhone(raw);
    if (ug) return ug;
    const s = strip(raw);
    if (!/^\+[1-9]\d{8,15}$/.test(s) || s.startsWith('+256')) return null;
    const p = parsePhoneNumberFromString(s);
    return p && p.isValid() && p.number.length >= 11 && p.number.length <= 16 ? p.number : null;
}

/** Tidies a number that is right; leaves a wrong one as it is so the person can see and fix it. */
export const tidyPhone = (raw: unknown): string => fullPhone(raw) ?? String(raw ?? '').trim();

/** Digits as we store them that are a full number of another country (254712345678). */
export function isForeignStored(raw: unknown): boolean {
    const d = String(raw ?? '').replace(/\D/g, '');
    return d.length >= 10 && !/^(0|256)/.test(d) && !!fullPhone(`+${d}`);
}

/** A stored number, ready to be shown in a phone box: a foreign one gets its + back, so the box shows the right country. */
export const editPhone = (stored: unknown): string => (isForeignStored(stored) ? `+${String(stored).replace(/\D/g, '')}` : String(stored ?? ''));

/** For matching one person written in different ways: the last 9 digits, or every digit of a foreign number so it never matches a Uganda one. */
export function phoneKey(raw: unknown): string {
    const d = String(raw ?? '').replace(/\D/g, '');
    return isForeignStored(d) ? d : d.slice(-9);
}

// ---- Countries -----------------------------------------------------------------------------------------------------------
export interface PhoneCountry { iso: CountryCode; code: string; name: string }

// other names people type for a country
const ALSO: Partial<Record<CountryCode, string>> = {
    GB: 'uk britain england scotland wales', US: 'usa america', AE: 'uae dubai emirates', CD: 'drc congo kinshasa', CG: 'congo brazzaville', CI: 'ivory coast',
    SZ: 'swaziland', TR: 'turkey', CZ: 'czech republic', NL: 'holland', MM: 'burma', KR: 'korea', CV: 'cape verde', SS: 'juba',
};
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '');
let all: PhoneCountry[] | null = null;

/** Every country, Uganda first and then by name. Built once; works offline. */
export function phoneCountries(): PhoneCountry[] {
    if (all) return all;
    let names: Intl.DisplayNames | null = null;
    try { names = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* a very old phone: show the two-letter code */ }
    // numbers in these places are shorter than the 10 digits we can store safely
    const tooShort = new Set(['AD', 'FK', 'FO', 'GL', 'NC', 'NU', 'SH', 'TA', 'TK', 'PM', 'WF', 'AC', 'CK', 'KI', 'NF', 'TO', 'TV', 'WS']);
    all = getCountries().filter(iso => !tooShort.has(iso)).map(iso => ({ iso, code: getCountryCallingCode(iso) as string, name: names?.of(iso) || iso }))
        .sort((a, b) => (a.iso === 'UG' ? -1 : b.iso === 'UG' ? 1 : a.name.localeCompare(b.name)));
    return all;
}

// the main country of a code that several share
const MAIN: Record<string, CountryCode> = { '1': 'US', '7': 'RU', '44': 'GB', '39': 'IT', '47': 'NO', '61': 'AU', '212': 'MA', '262': 'RE', '358': 'FI', '590': 'GP', '599': 'CW' };

/** Search by country name ("ken", "uk") or by code ("254", "+44"). */
export function searchCountries(q: string): PhoneCountry[] {
    const s = plain(q.trim()), digits = s.replace(/[\s+]/g, '');
    if (!s) return phoneCountries();
    if (/^\d+$/.test(digits)) return phoneCountries().filter(c => c.code.startsWith(digits))
        .sort((a, b) => a.code.length - b.code.length || Number(MAIN[b.code] === b.iso) - Number(MAIN[a.code] === a.iso));
    const rank = (c: PhoneCountry) => ((ALSO[c.iso] || '').split(' ').includes(s) || plain(c.name) === s ? 2 : plain(c.name).startsWith(s) ? 1 : 0);
    return phoneCountries().filter(c => plain(c.name).includes(s) || (ALSO[c.iso] || '').includes(s) || c.iso.toLowerCase() === s).sort((a, b) => rank(b) - rank(a));
}

/** The country of a number that starts with +, once its code is complete, and what comes after the code. */
export function splitForeign(raw: string): { country: PhoneCountry; rest: string } | null {
    const s = strip(raw);
    if (!s.startsWith('+')) return null;
    const list = phoneCountries().filter(c => s.startsWith(`+${c.code}`));
    if (!list.length) return null;
    const exact = parsePhoneNumberFromString(s)?.country;
    const country = list.find(c => c.iso === exact) || list.find(c => c.iso === MAIN[c.code]) || list[0];
    return { country, rest: s.slice(country.code.length + 1) };
}

/** What to tell somebody whose number is not right, in the words of the country they chose. */
export function phoneHelp(raw: unknown): string {
    const f = splitForeign(String(raw ?? ''));
    return f && f.country.iso !== 'UG' ? `This is not a full phone number for ${f.country.name} (+${f.country.code}). Check the number or choose another country.` : PHONE_HELP;
}
/** The short form, under a row in a list. */
export const phoneHelpShort = (raw: unknown): string => (phoneHelp(raw) === PHONE_HELP ? 'Phone needs 256 and then 9 digits, for example 256772123456. For another country, choose the country.' : phoneHelp(raw));
