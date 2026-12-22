// Super agent (Marketing desk): act for an agent who has no smartphone or email. Every call names the agent; the
// database checks the caller is on the Marketing desk (or an admin) and files everything under that agent.
import { supabase as supabaseClient } from './supabaseClient';
import type { Row } from './outreachTemplate';

export interface SaAgent { staff_id: string; name: string; code: string; phone: string | null; agent_type: string; registered_today: number; registered: number; listed: number }
export interface SaRegisterInput { name: string; phone: string; email?: string; location: string; campaign?: string; consent: boolean; registeredOn?: string }
export interface PhoneFix { kind: 'registration' | 'person'; id: string; name: string; phone: string; registered_on: string }
export interface ScannedPerson { name: string; phone: string; smartphone: string; sex: string; district: string; village: string; occupation: string; photo: number; unclear: boolean }

const call = async <T,>(fn: string, args: Record<string, unknown>): Promise<T> => {
    const { data, error } = await supabaseClient.rpc(fn, args);
    if (error) throw new Error(/schema cache|could not find the function/i.test(error.message) ? 'This page is not set up on the database yet.' : error.message);
    return data as T;
};

export const loadAgents = () => call<SaAgent[]>('sa_agents', {});
export const loadAgentRows = (staff: string) => call<{ agent: string; people: Row[] }>('sa_op_rows', { p_staff: staff });
export const savePersonFor = (staff: string, p: Row) => call<{ ok: boolean; error?: string; learner_id?: string }>('sa_op_save_person', { p_staff: staff, p });
export const importFor = (staff: string, people: Row[]) =>
    call<{ people_added: number; people_updated: number; errors: { sheet: string; row: number; error: string }[] }>('sa_op_import', { p_staff: staff, p: { people, lessons: [], requests: [] } });
export const registerFor = (staff: string, x: SaRegisterInput) => call<{ ok: boolean; code?: string; message?: string; already?: boolean }>('sa_register_student', {
    p_staff: staff, p_name: x.name, p_email: x.email || null, p_phone: x.phone, p_course_title: 'AI Fundamentals (free)', p_course_slug: 'ai-fundamentals',
    p_campaign: x.campaign || null, p_notes: null, p_consent: x.consent, p_location: x.location || null,
    ...(x.registeredOn ? { p_registered_on: x.registeredOn } : {}),
});
export const phoneFixesFor = (staff: string) => call<PhoneFix[]>('sa_phone_fixes', { p_staff: staff });
export const fixPhoneFor = (staff: string, x: PhoneFix, phone: string) =>
    call<{ ok: boolean; message?: string }>('sa_fix_phone', { p_staff: staff, p_kind: x.kind, p_id: x.id, p_phone: phone });

export async function shrinkPhoto(file: File, max = 2000): Promise<{ mime: string; data: string; preview: string }> {
    const url = URL.createObjectURL(file);
    try {
        const img = await new Promise<HTMLImageElement>((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = url; });
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.round(img.naturalWidth * scale); c.height = Math.round(img.naturalHeight * scale);
        c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
        const preview = c.toDataURL('image/jpeg', 0.82);
        return { mime: 'image/jpeg', data: preview.split(',')[1], preview };
    } finally { URL.revokeObjectURL(url); }
}

export async function scanFormsFor(staff: string, images: { mime: string; data: string }[]): Promise<ScannedPerson[]> {
    const { data, error } = await supabaseClient.functions.invoke('outreach-scan-forms', { body: { images, for_staff: staff } });
    if (error) {
        let msg = 'Could not read the photos. Please try again.';
        try { const b = await (error as { context?: Response }).context?.json(); if (b?.error) msg = b.error; } catch { /* keep the plain message */ }
        throw new Error(msg);
    }
    return ((data as { people?: ScannedPerson[] })?.people || []).map(p => ({ ...p, smartphone: p.smartphone === 'Unknown' ? '' : p.smartphone, sex: p.sex === 'Unknown' ? '' : p.sex }));
}

export const kampalaToday = (): string => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Kampala' }).format(new Date());
export const key9 = (p: string) => String(p || '').replace(/\D/g, '').slice(-9);

// Add an agent who has no email or smartphone: name and phone only, no login
export const createAgent = (name: string, phone: string) =>
    call<{ ok: boolean; message?: string; code?: string; staff_id?: string; active?: boolean }>('sa_create_agent', { p_name: name, p_phone: phone });
