import { siteStore } from "./store";
import type { StateValue } from "./types";
import {getDefinition, getValueType, isStateValue, isValidStateValue,} from "./schema";

function assertClient(): void {
    if (typeof window === "undefined") throw new Error("[Store] State mutations are client-only.");
}

function get(key: string): StateValue {
    const { state } = siteStore.getState();

    if (!Object.hasOwn(state, key)) throw new Error(`[Store] Unknown state property: "${key}".`);

    return state[key];
}

function set(key: string, value: unknown,): void {
    assertClient();

    const definition = getDefinition(key);
    const current = get(key);

    if (!isValidStateValue(value, definition.type,))
        throw new Error(`[Store] "${key}" expects ` + `${definition.type}, received ` + `${getValueType(value)}.`);

    if (Object.is(current, value)) return;

    siteStore.setState(({ state }) => ({
        state: {...state, [key]: structuredClone(value),},
    }));
}

function toggle(key: string): void {
    const value = get(key);

    if (typeof value !== "boolean") throw new Error(`[Store] "${key}" must be a boolean.`);

    set(key, !value);
}

function increment(key: string, amount = 1): void {
    const value = get(key);

    if (typeof value !== "number") throw new Error(`[Store] "${key}" must be a number.`);

    if (!Number.isFinite(amount)) throw new Error("[Store] Invalid amount.");

    set(key, value + amount);
}

function decrement(key: string, amount = 1): void {
    increment(key, -amount);
}

function append(key: string, item: unknown): void {
    const value = get(key);

    if (!Array.isArray(value)) throw new Error(`[Store] "${key}" must be an array.`);

    if (!isStateValue(item)) throw new Error("[Store] Invalid array item.");

    set(key, [...value, item]);
}

function removeAt(key: string, index: number): void {
    const value = get(key);

    if (!Array.isArray(value)) throw new Error(`[Store] "${key}" must be an array.`);

    if (!Number.isInteger(index) || index < 0 || index >= value.length) throw new Error("[Store] Invalid array index.");

    set(key, value.filter((_, i) => i !== index));
}

function clear(key: string): void {
    const value = get(key);

    if (!Array.isArray(value)) throw new Error(`[Store] "${key}" must be an array.`);
    if (value.length === 0) return;

    set(key, []);
}

function reset(key: string): void {
    assertClient();

    const definition = getDefinition(key);

    set(key, definition.default);
}

export const actions = {get, set, toggle, increment, decrement, append, removeAt, clear, reset,};