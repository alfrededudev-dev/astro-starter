import { useEffect } from "react";
import { useStore } from "zustand";
import { siteStore } from "./store";
import {initializePersistence,} from "./persistence";
import type { StateValue } from "./types";

export function usePersistence(): void {
    useEffect(() => {initializePersistence();}, []);
}

export function useSiteState<T extends StateValue = StateValue>(key: string): T {
    usePersistence();

    return useStore(siteStore, ({ state }) => {
        if (!Object.hasOwn(state, key)) throw new Error(`[Store] Unknown state property: "${key}".`);
        return state[key] as T;
    });
}