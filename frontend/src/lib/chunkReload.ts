// After every release the site's code files get new names. A page that was opened before the release still asks for
// the old names, those files are gone, and the screen used to fall over with "Something went wrong".
// This file spots that case and quietly reloads the page once, so the learner gets the new version instead.
import { lazy, ComponentType } from 'react';

const KEY = 'welile_reloaded_for_update_at';
const WINDOW_MS = 30 * 1000;

const CHUNK_ERROR = /Failed to fetch dynamically imported module|error loading dynamically imported module|Importing a module script failed|Loading (CSS )?chunk [\w-]+ failed|Unable to preload CSS|is not a valid JavaScript MIME type|Expected a JavaScript/i;

export function isChunkLoadError(err: unknown): boolean {
    const e = err as { name?: string; message?: string } | null;
    if (!e) return false;
    return e.name === 'ChunkLoadError' || CHUNK_ERROR.test(String(e.message || e));
}

/** Reload the page to pick up the newest release. Does nothing (returns false) if we already reloaded in the last 30 seconds, so it can never loop. */
export function reloadOnceForNewVersion(): boolean {
    try {
        const last = Number(sessionStorage.getItem(KEY) || 0);
        if (Date.now() - last < WINDOW_MS) return false;
        sessionStorage.setItem(KEY, String(Date.now()));
    } catch { /* private mode: still try once */ }
    window.location.reload();
    return true;
}

/** Like React.lazy, but a screen whose file vanished after a release reloads the page once instead of crashing. */
export function lazyWithReload<T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) {
    return lazy(() => factory().catch(err => {
        if (isChunkLoadError(err) && reloadOnceForNewVersion()) return new Promise<{ default: T }>(() => { /* page is reloading */ });
        throw err;
    }));
}

/** Vite reports failed preloads with this event; reload once rather than showing an error. */
export function installChunkReload() {
    window.addEventListener('vite:preloadError', (event: Event) => {
        if (reloadOnceForNewVersion()) event.preventDefault();
    });
}
