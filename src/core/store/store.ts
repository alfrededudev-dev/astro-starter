import { createStore } from "zustand/vanilla";
import { getInitialState } from "./schema";
import type { SiteStore } from "./types";

export const siteStore = createStore<SiteStore>(() => ({
    state: getInitialState(),
}));

export { getInitialState };