// Remembers (per browser) which materi the reader has finished reading, so
// the kuis unlocks only after the reading timer. Storage can be unavailable
// (private mode, blocked site data); every access is guarded.

export const READING_SECONDS = 10;

const key = (slug: string) => `faunaheaven:read:${slug}`;
const listeners = new Set<() => void>();

export function hasRead(slug: string) {
    try {
        return window.localStorage.getItem(key(slug)) !== null;
    } catch {
        return false;
    }
}

export function markRead(slug: string) {
    try {
        window.localStorage.setItem(key(slug), new Date().toISOString());
    } catch {
        // Not persisted; the reader just waits again next time.
    }
    listeners.forEach((listener) => listener());
}

/** For useSyncExternalStore: notified on markRead and on other tabs' writes. */
export function subscribeReading(listener: () => void) {
    listeners.add(listener);
    window.addEventListener("storage", listener);
    return () => {
        listeners.delete(listener);
        window.removeEventListener("storage", listener);
    };
}
