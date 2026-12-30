import { siteStore } from "./store";
import {stateSchema, isValidStateValue,} from "./schema";
import type {PersistenceMode, SiteState, StateValue,} from "./types";

const STORAGE_PREFIX = "cms:state:v1:";

let initialized = false;

let unsubscribe: (() => void) | undefined;

export function getStorageKey(key: string,): string {
    return `${STORAGE_PREFIX}${key}`;
}

function getStorage(mode: PersistenceMode,): Storage | null {
    if (typeof window === "undefined") return null;

    try {
        switch (mode) {
            case "local":
                return window.localStorage;

            case "session":
                return window.sessionStorage;

            default:
                return null;
        }
    } catch {
        return null;
    }
}

function readValue(key: string, mode: PersistenceMode, ): unknown {
    const storage = getStorage(mode);

    if (!storage) return undefined;

    try {
        const raw = storage.getItem(getStorageKey(key));

        if (raw === null) return undefined;

        return JSON.parse(raw);
    } catch {
        return undefined;
    }
}

function writeValue(key: string, value: StateValue, mode: PersistenceMode,): void {
    const storage = getStorage(mode);

    if (!storage) return;

    try {
        storage.setItem(getStorageKey(key), JSON.stringify(value),);
    } catch {
        // Storage may be unavailable or full.
    }
}

function removeValue(key: string, mode: PersistenceMode,): void {
    const storage = getStorage(mode);

    if (!storage) return;

    try {
        storage.removeItem(getStorageKey(key));
    } catch {
        // Storage may be unavailable.
    }
}

function cleanupStorage(mode: "local" | "session",): void {
    const storage = getStorage(mode);

    if (!storage) return;

    try {
        for (let index = storage.length - 1; index >= 0; index--) {
            const storageKey = storage.key(index);

            if (!storageKey || !storageKey.startsWith(STORAGE_PREFIX)) continue;

            const stateKey = storageKey.slice(STORAGE_PREFIX.length);

            if (!Object.hasOwn(stateSchema, stateKey) || stateSchema[stateKey].persistence !== mode) storage.removeItem(storageKey);
        }
    } catch {
        // Storage may be unavailable.
    }
}

function restoreState(): void {
    const restored: SiteState = {};

    for (const [key, definition] of Object.entries(stateSchema)) {
        const mode = definition.persistence ?? "none";

        if (mode === "none") continue;

        const value = readValue(key, mode);

        if (isValidStateValue(value, definition.type,)) {
            restored[key] = value;
        } else {
            removeValue(key, mode);
        }
    }

    if (Object.keys(restored).length === 0) return

    siteStore.setState(({ state }) => ({state: {...state, ...restored,},}));
}

function persistChanges(current: SiteState, previous: SiteState,): void {
    for (const [key, definition] of Object.entries(stateSchema)) {
        const mode = definition.persistence ?? "none";

        if (mode === "none") continue;
        if (Object.is(current[key], previous[key],)) continue;
        if (!isValidStateValue(current[key], definition.type,)) continue;

        writeValue(key, current[key], mode,);
    }
}

export function initializePersistence(): void {
    if (typeof window === "undefined" || initialized) return;

    initialized = true;

    cleanupStorage("local");
    cleanupStorage("session");

    restoreState();

    unsubscribe = siteStore.subscribe(
        (current, previous) => {
            persistChanges(current.state, previous.state,);
        }
    );
}

export function disposePersistence(): void {
    unsubscribe?.();

    unsubscribe = undefined;
    initialized = false;
}

if (import.meta.hot) {
    import.meta.hot.dispose(disposePersistence);
}