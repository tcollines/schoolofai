/**
 * The one phone rule for the whole app: a Uganda number, stored as 256 and 9 digits (256772123456).
 * People may type 0772 123 456, 772 123 456, +256 772 123 456 or 256 772 123 456, with spaces or dashes.
 * Everything else is refused, including foreign numbers. The database applies the same rule (function _ug_phone).
 * Same file in frontend/src/lib and admin-portal/src/lib; keep the two in step.
 */
export const PHONE_HELP = 'Enter a Uganda phone number: 256 and then 9 digits, for example 256772123456. You can also type it as 0772123456.';
export const PHONE_PLACEHOLDER = '256 7XX XXX XXX';

/** The number as we store it, or null when it is not a full Uganda number. */
export function ugPhone(raw: unknown): string | null {
    const s = String(raw ?? '').replace(/[\s\u00A0\u2010-\u2015\u2212-]/g, '');
    return /^(\+?256|0)[1-9]\d{8}$/.test(s) || /^7\d{8}$/.test(s) ? `256${s.slice(-9)}` : null;
}

/** Tidies a number that was read or typed when it is right; leaves a wrong one as it is so the person can see and fix it. */
export const tidyPhone = (raw: unknown): string => ugPhone(raw) ?? String(raw ?? '').trim();
