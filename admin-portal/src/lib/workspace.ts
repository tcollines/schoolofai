// Each of the four staff has one "desk" (CEO, COO, Marketing, Finance and admin) on top of the normal admin access.
// The role lives in the database (public.workspace_roles) and is read with the function my_workspace().
// It is cached for 10 minutes in the browser so screens do not ask again on every page.
import { useEffect, useState } from 'react';
import { supabaseClient } from './supabaseClient';

export type WorkspaceRole = 'ceo' | 'coo' | 'marketing' | 'finance';

export const WORKSPACE_INFO: Record<WorkspaceRole, { title: string; short: string; blurb: string }> = {
    ceo: { title: 'CEO desk', short: 'CEO', blurb: 'Key numbers and requests waiting for your approval' },
    coo: { title: 'COO desk', short: 'COO', blurb: 'Everything that needs attention across the school' },
    marketing: { title: 'Marketing desk', short: 'Marketing', blurb: 'Agents, sign-ups and traffic' },
    finance: { title: 'Finance desk', short: 'Finance', blurb: 'Requests to review and pay, Front desk and money' },
};

const KEY = 'welile_workspace_v1';
const MAX_AGE_MS = 10 * 60 * 1000;
const isRole = (v: unknown): v is WorkspaceRole => v === 'ceo' || v === 'coo' || v === 'marketing' || v === 'finance';

const readCache = (): { role: WorkspaceRole | null; at: number } | null => {
    try {
        const raw = sessionStorage.getItem(KEY);
        if (!raw) return null;
        const v = JSON.parse(raw) as { role: string | null; at: number };
        return { role: isRole(v.role) ? v.role : null, at: v.at };
    } catch { return null; }
};

/** The signed-in person's desk, or null when they have none. Never throws. */
export async function fetchMyWorkspace(force = false): Promise<WorkspaceRole | null> {
    const hit = readCache();
    if (!force && hit && Date.now() - hit.at < MAX_AGE_MS) return hit.role;
    try {
        const { data, error } = await supabaseClient.rpc('my_workspace');
        if (error) return hit?.role ?? null;
        const role = isRole(data) ? data : null;
        try { sessionStorage.setItem(KEY, JSON.stringify({ role, at: Date.now() })); } catch { /* storage blocked: fine */ }
        return role;
    } catch { return hit?.role ?? null; }
}

export function clearWorkspaceCache(): void {
    try { sessionStorage.removeItem(KEY); } catch { /* ignore */ }
}

export function useWorkspaceRole(): { role: WorkspaceRole | null; loading: boolean } {
    const [role, setRole] = useState<WorkspaceRole | null>(() => readCache()?.role ?? null);
    const [loading, setLoading] = useState(() => !readCache());
    useEffect(() => {
        let alive = true;
        void fetchMyWorkspace().then(r => { if (alive) { setRole(r); setLoading(false); } });
        return () => { alive = false; };
    }, []);
    return { role, loading };
}
