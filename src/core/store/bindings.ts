import type {Bindings, SiteState, StateValue,} from "./types";

export function resolveBindings(state: SiteState, bindings: Bindings,): Record<string, StateValue> {
    return Object.fromEntries(Object.entries(bindings).map(([prop, key]) => {
            if (!Object.hasOwn(state, key)) throw new Error(`[Bindings] Unknown state property: "${key}".`);
            return [prop, state[key]];
        })
    );
}