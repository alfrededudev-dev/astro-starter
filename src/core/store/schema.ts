import rawSchema from "@/store/state.json";
import type {StateSchema, StateDefinition, StateType, StateValue, SiteState,} from "./types";

export function getValueType(value: unknown,): string {
    if (value === null) return "null";
    if (Array.isArray(value)) return "array";

    return typeof value;
}

export function isStateValue(value: unknown, ancestors = new Set<object>(),): value is StateValue {
    if (value === null) return true;

    if (typeof value === "string" || typeof value === "boolean") return true;

    if (typeof value === "number") return Number.isFinite(value);

    if (typeof value !== "object") return false;

    if (ancestors.has(value)) return false;

    const prototype = Object.getPrototypeOf(value);

    if (!Array.isArray(value) && prototype !== Object.prototype && prototype !== null) return false;

    ancestors.add(value);

    const valid = Array.isArray(value)
        ? Array.from(value).every(item => isStateValue(item, ancestors))
        : Object.values(value).every(item => isStateValue(item, ancestors));

    ancestors.delete(value);

    return valid;
}

export function isValidStateValue(value: unknown, type: StateType,): value is StateValue {
    return (isStateValue(value) && getValueType(value) === type);
}

export const stateSchema = rawSchema as StateSchema;

export function getDefinition(key: string,): StateDefinition {
    if (!Object.hasOwn(stateSchema, key)) throw new Error(`[Store] Unknown state property: "${key}".`);

    return stateSchema[key];
}

export function getInitialState(): SiteState {
    return Object.fromEntries(Object.entries(stateSchema).map(([key, definition]) => [key, structuredClone(definition.default),]));
}