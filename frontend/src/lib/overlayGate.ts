import { useEffect, useState } from 'react';

/**
 * Keeps pop-ups from piling up: while the "What's new" tour is open, the install messages wait.
 * The tour marks itself open/closed here; the install messages read it.
 */
let tourOpen = false;
const listeners = new Set<() => void>();

export const setTourOpen = (open: boolean) => {
    if (tourOpen === open) return;
    tourOpen = open;
    listeners.forEach(l => l());
};

export const useTourOpen = (): boolean => {
    const [open, setOpen] = useState(tourOpen);
    useEffect(() => {
        const l = () => setOpen(tourOpen);
        listeners.add(l);
        l();
        return () => { listeners.delete(l); };
    }, []);
    return open;
};
