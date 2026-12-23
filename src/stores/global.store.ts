import {create} from "zustand";

export type GlobalState = Record<never, never>;

export const useGlobalStore = create<GlobalState>(() => ({}));