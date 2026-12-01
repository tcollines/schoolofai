// Requisitions: a staff member asks for money (what, amount, why), Finance reviews, the CEO approves, Finance pays.
// Every wrapper is non-throwing and returns { ok, error, data }, so a screen can always show a friendly message.
import { useCallback, useEffect, useState } from 'react';
import { supabaseClient } from './supabaseClient';

export interface Res<T> { ok: boolean; error: string | null; data: T | null }

async function call<T>(fn: string, args?: Record<string, unknown>): Promise<Res<T>> {
    try {
        const { data, error } = await supabaseClient.rpc(fn, args);
        if (error) return { ok: false, error: error.message, data: null };
        return { ok: true, error: null, data: data as T };
    } catch (e) {
        return { ok: false, error: e instanceof Error ? e.message : 'Something went wrong. Please try again.', data: null };
    }
}

export type ReqStatus = 'submitted' | 'awaiting_ceo' | 'approved' | 'paid' | 'declined_review' | 'declined_ceo' | 'cancelled';
export type ReqScope = 'mine' | 'review' | 'approve' | 'pay' | 'all';

export interface ReqEvent { at: string; actor_name: string | null; action: string; note: string | null }

export interface Requisition {
    id: string; number: string; what: string; amount_ugx: number; why: string;
    attachment_path: string | null; attachment_name: string | null; status: ReqStatus;
    requester_id: string; requester_name: string | null; created_at: string; updated_at: string;
    review_note: string | null; reviewer_name: string | null; reviewed_at: string | null;
    approval_note: string | null; approver_name: string | null; approved_at: string | null;
    payment_note: string | null; payment_reference: string | null; payer_name: string | null; paid_at: string | null;
    events: ReqEvent[] | null;
}

export interface ReqCounts { mine_open: number; to_review: number; to_approve: number; to_pay: number; total_open: number }
export const EMPTY_COUNTS: ReqCounts = { mine_open: 0, to_review: 0, to_approve: 0, to_pay: 0, total_open: 0 };

export type Tone = 'amber' | 'blue' | 'violet' | 'green' | 'red' | 'grey';

export const STAGE: Record<ReqStatus, { label: string; tone: Tone; next: string }> = {
    submitted: { label: 'With Finance for review', tone: 'amber', next: 'Finance will accept or decline it.' },
    awaiting_ceo: { label: 'Waiting for the CEO', tone: 'blue', next: 'Finance accepted it. The CEO will approve or decline it.' },
    approved: { label: 'Approved, waiting for payment', tone: 'violet', next: 'The CEO approved it. Finance will pay it and note that it is paid.' },
    paid: { label: 'Paid', tone: 'green', next: 'Finished. It has been paid.' },
    declined_review: { label: 'Declined by Finance', tone: 'red', next: 'Stopped here. Finance declined it.' },
    declined_ceo: { label: 'Declined by the CEO', tone: 'red', next: 'Stopped here. The CEO declined it.' },
    cancelled: { label: 'Cancelled', tone: 'grey', next: 'Stopped here. The request was cancelled.' },
};

export const TONE_CLASS: Record<Tone, string> = {
    amber: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-200',
    blue: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-200',
    violet: 'bg-violet-100 text-violet-800 dark:bg-violet-900/40 dark:text-violet-200',
    green: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200',
    red: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-200',
    grey: 'bg-stone-200 text-stone-700 dark:bg-slate-700 dark:text-slate-200',
};

export const isOpen = (s: ReqStatus) => s === 'submitted' || s === 'awaiting_ceo' || s === 'approved';
export const isDeclined = (s: ReqStatus) => s === 'declined_review' || s === 'declined_ceo';

export const formatUgx = (n: number | null | undefined) => `UGX ${Math.round(Number(n) || 0).toLocaleString('en-US')}`;

// ---------- API ----------

export const submitRequisition = (what: string, amount: number, why: string, path?: string | null, name?: string | null) =>
    call<{ ok: boolean; id: string; number: string; status: ReqStatus }>('req_submit', {
        p_what: what, p_amount: amount, p_why: why, p_attachment: path ?? null, p_attachment_name: name ?? null,
    });

export const listRequisitions = (scope: ReqScope) => call<Requisition[]>('req_list', { p_scope: scope });
export const requisitionCounts = () => call<ReqCounts>('req_counts');
export const reviewRequisition = (id: string, accept: boolean, note?: string) => call<unknown>('req_review', { p_id: id, p_accept: accept, p_note: note?.trim() || null });
export const approveRequisition = (id: string, approve: boolean, note?: string) => call<unknown>('req_approve', { p_id: id, p_approve: approve, p_note: note?.trim() || null });
export const markRequisitionPaid = (id: string, note?: string, reference?: string) => call<unknown>('req_mark_paid', { p_id: id, p_note: note?.trim() || null, p_reference: reference?.trim() || null });
export const cancelRequisition = (id: string) => call<unknown>('req_cancel', { p_id: id });

// ---------- Attachments (private bucket "requisitions") ----------

export const ATTACH_MAX_BYTES = 5 * 1024 * 1024;
const ATTACH_EXT = ['pdf', 'jpg', 'jpeg', 'png'];

/** Plain-words reason the file cannot be used, or null when it is fine. */
export function attachmentProblem(file: File): string | null {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!ATTACH_EXT.includes(ext)) return 'Please attach a PDF or a photo (JPG or PNG).';
    if (file.size > ATTACH_MAX_BYTES) return 'That file is bigger than 5 MB. Please attach a smaller one.';
    if (file.size === 0) return 'That file is empty. Please choose another one.';
    return null;
}

export async function uploadAttachment(file: File): Promise<Res<{ path: string; name: string }>> {
    try {
        const problem = attachmentProblem(file);
        if (problem) return { ok: false, error: problem, data: null };
        const { data: u } = await supabaseClient.auth.getUser();
        const userId = u.user?.id;
        if (!userId) return { ok: false, error: 'Please sign in again and retry.', data: null };
        const safe = file.name.replace(/[^A-Za-z0-9._-]+/g, '_').slice(-80);
        const path = `${userId}/${crypto.randomUUID()}-${safe}`;
        const { error } = await supabaseClient.storage.from('requisitions').upload(path, file, { contentType: file.type || undefined });
        if (error) return { ok: false, error: error.message, data: null };
        return { ok: true, error: null, data: { path, name: file.name } };
    } catch (e) {
        return { ok: false, error: e instanceof Error ? e.message : 'The file could not be uploaded.', data: null };
    }
}

export async function attachmentUrl(path: string): Promise<Res<string>> {
    try {
        const { data, error } = await supabaseClient.storage.from('requisitions').createSignedUrl(path, 300);
        if (error || !data?.signedUrl) return { ok: false, error: error?.message || 'The file could not be opened.', data: null };
        return { ok: true, error: null, data: data.signedUrl };
    } catch (e) {
        return { ok: false, error: e instanceof Error ? e.message : 'The file could not be opened.', data: null };
    }
}

// ---------- Hook ----------

/** Counts for badges. Never throws; on failure the counts stay at zero. */
export function useRequisitionCounts(): { counts: ReqCounts; reload: () => void } {
    const [counts, setCounts] = useState<ReqCounts>(EMPTY_COUNTS);
    const reload = useCallback(() => {
        void requisitionCounts().then(r => {
            if (r.ok && r.data) setCounts({ ...EMPTY_COUNTS, ...r.data });
        });
    }, []);
    useEffect(() => { reload(); }, [reload]);
    return { counts, reload };
}
