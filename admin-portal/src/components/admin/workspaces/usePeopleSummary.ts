import { useEffect, useState } from 'react';
import { computePeopleMetrics, loadPeople, type PeopleMetrics, type PersonRow } from '../../../lib/peopleMetrics';

/** The shared people list (cached 90 s by loadPeople) and its numbers. Never throws. */
export function usePeopleSummary(): { rows: PersonRow[]; metrics: PeopleMetrics | null; loading: boolean; error: string | null } {
    const [state, setState] = useState<{ rows: PersonRow[]; metrics: PeopleMetrics | null; loading: boolean; error: string | null }>({ rows: [], metrics: null, loading: true, error: null });
    useEffect(() => {
        let alive = true;
        loadPeople().then(({ rows, error }) => {
            if (!alive) return;
            setState({ rows, metrics: error ? null : computePeopleMetrics(rows), loading: false, error });
        }).catch(e => { if (alive) setState({ rows: [], metrics: null, loading: false, error: String(e?.message || e) }); });
        return () => { alive = false; };
    }, []);
    return state;
}
