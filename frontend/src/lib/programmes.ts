import { supabase } from './supabaseClient';
import { getReferral } from './acquisition';

export interface Programme {
    slug: string; title: string; short_title: string; tagline?: string; summary?: string; organiser?: string;
    partners: string[]; starts_on?: string; ends_on?: string;
    outcomes: { title: string; text: string }[]; perks: string[];
    poster_url?: string; contact_phones: string[]; contact_email?: string; whatsapp_url?: string; partner_form_url?: string;
    hashtags?: string; registration_open: boolean; replays: boolean; featured: boolean;
}

export async function loadProgrammes(): Promise<Programme[]> {
    try {
        const { data, error } = await supabase.from('programmes').select('*').eq('is_published', true).order('sort_order').order('created_at');
        return error ? [] : ((data || []) as Programme[]);
    } catch { return []; }
}

export async function loadProgramme(slug: string): Promise<Programme | null> {
    try {
        const { data } = await supabase.from('programmes').select('*').eq('slug', slug).eq('is_published', true).maybeSingle();
        return (data as Programme) || null;
    } catch { return null; }
}

export async function myProgrammeSlugs(): Promise<string[]> {
    try {
        const { data: s } = await supabase.auth.getSession();
        if (!s.session) return [];
        const { data } = await supabase.from('learn_enrollments').select('course_slug').eq('user_id', s.session.user.id);
        return (data || []).map((r: { course_slug: string }) => r.course_slug);
    } catch { return []; }
}

export async function registerForProgramme(slug: string, f: { name: string; email: string; phone: string; location: string; organisation: string }): Promise<{ ok: boolean; error?: string; enrolled?: boolean }> {
    const { data, error } = await supabase.rpc('programme_register', {
        p_slug: slug, p_name: f.name.trim(), p_email: f.email.trim(), p_phone: f.phone.trim(), p_location: f.location.trim(),
        p_organisation: f.organisation.trim(), p_ref: getReferral()?.code || null, p_consent: true
    });
    if (error) return { ok: false, error: 'Something went wrong. Please try again.' };
    return data as { ok: boolean; error?: string; enrolled?: boolean };
}

export async function enrolInProgramme(slug: string): Promise<{ ok: boolean; error?: string }> {
    const { data, error } = await supabase.rpc('programme_enrol', { p_slug: slug });
    if (error) return { ok: false, error: 'Something went wrong. Please try again.' };
    return data as { ok: boolean; error?: string };
}

/** "14 to 19 December 2026" */
export function programmeDates(p: Programme): string {
    if (!p.starts_on) return '';
    const f = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d + 'T12:00:00').toLocaleDateString('en-GB', o);
    if (!p.ends_on || p.ends_on === p.starts_on) return f(p.starts_on, { day: 'numeric', month: 'long', year: 'numeric' });
    return `${f(p.starts_on, { day: 'numeric' })} to ${f(p.ends_on, { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
/** 'upcoming' | 'running' | 'ended' by Kampala date */
export function programmePhase(p: Programme): 'upcoming' | 'running' | 'ended' {
    const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Kampala' });
    if (p.starts_on && today < p.starts_on) return 'upcoming';
    if (p.ends_on && today > p.ends_on) return 'ended';
    return 'running';
}
