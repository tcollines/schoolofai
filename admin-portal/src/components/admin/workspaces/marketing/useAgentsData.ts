import { useCallback, useEffect, useState } from 'react';
import { loadAgents, loadRegistrations, type Agent, type Registration } from '../../../../lib/marketingAgents';

/** The agents and their newest registrations (cached for 90 seconds by the data layer). */
export function useAgentsData() {
    const [agents, setAgents] = useState<Agent[]>([]);
    const [regs, setRegs] = useState<Registration[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const reload = useCallback(async (force = false) => {
        setLoading(true);
        const [a, r] = await Promise.all([loadAgents(force), loadRegistrations(force)]);
        if (a.ok) { setAgents(a.data || []); setError(null); } else setError(a.error || 'Could not load the agents.');
        if (r.ok) setRegs(r.data || []);
        setLoading(false);
    }, []);

    useEffect(() => { void reload(); }, [reload]);
    return { agents, regs, loading, error, reload };
}
