import {beforeEach, describe, expect, it, vi} from "vitest";

vi.mock("@/store/state.json", () => ({
    default: {
        menuOpen: {
            type: "boolean",
            default: false,
        },
        modalOpen: {
            type: "boolean",
            default: false,
        },
        counter: {
            type: "number",
            default: 0,
        },
        query: {
            type: "string",
            default: "",
        },
        savedQuery: {
            type: "string",
            default: "",
        },
        items: {
            type: "array",
            default: [],
        },
        settings: {
            type: "object",
            default: {
                theme: "light",
            },
        },
    },
}));

import { actions } from "@/core/store/actions";
import {siteStore, getInitialState,} from "@/core/store/store";

beforeEach(() => {siteStore.setState({state: getInitialState(),});});

describe("Array actions", () => {
    it("appends an item", () => {
        actions.append("items", "first");

        expect(actions.get("items")).toEqual(["first",]);
    });

    it("appends multiple items", () => {
        actions.append("items", "first");
        actions.append("items", "second");
        actions.append("items", "third");

        expect(actions.get("items")).toEqual(["first", "second", "third",]);
    });

    it("appends an object", () => {
        actions.append("items", {id: 1, name: "Product",});

        expect(actions.get("items")).toEqual([{id: 1, name: "Product",},]);
    });

    it("removes an item by index", () => {
        actions.set("items", ["a", "b", "c"]);
        actions.removeAt("items", 1);

        expect(actions.get("items")).toEqual(["a", "c"]);
    });

    it("clears an array", () => {
        actions.set("items", ["a", "b"]);
        actions.clear("items");

        expect(actions.get("items")).toEqual([]);
    });

    it("resets an array", () => {
        actions.append("items", "first");
        actions.reset("items");

        expect(actions.get("items")).toEqual([]);
    });

    it("replaces an entire array", () => {
        actions.set("items", ["a", "b"]);
        actions.set("items", ["c"]);

        expect(actions.get("items")).toEqual(["c"]);
    });

    it("does not mutate the previous array", () => {
        actions.set("items", ["a"]);

        const previous = actions.get("items");

        actions.append("items", "b");

        expect(previous).toEqual(["a"]);
        expect(actions.get("items")).toEqual(["a", "b",]);
    });

    it("preserves unrelated state references", () => {
        const previous = actions.get("settings");

        actions.append("items", "a");

        expect(actions.get("settings")).toBe(previous);
    });

    it("clones external values", () => {
        const item = { name: "Original" };

        actions.append("items", item);

        item.name = "Changed";

        expect(actions.get("items")).toEqual([{ name: "Original" },]);
    });
});

describe("Validation", () => {
    it("rejects unknown state properties", () => {
        expect(() => actions.get("unknown")).toThrow();
        expect(() => actions.set("unknown", true)).toThrow();
    });

    it("rejects incompatible types", () => {
        expect(() => actions.set("menuOpen", "true")).toThrow();
        expect(() => actions.set("counter", "10")).toThrow();
        expect(() => actions.set("items", {})).toThrow();
    });

    it("rejects invalid toggle targets", () => {
        expect(() => actions.toggle("counter")).toThrow();
    });

    it("rejects invalid numeric targets", () => {
        expect(() => actions.increment("query")).toThrow();
        expect(() => actions.decrement("menuOpen")).toThrow();
    });

    it("rejects invalid array targets", () => {
        expect(() => actions.append("counter", 1)).toThrow();

        expect(() => actions.clear("query")).toThrow();
    });

    it("rejects invalid array indices", () => {
        actions.set("items", ["a", "b"]);

        expect(() => actions.removeAt("items", -1)).toThrow();
        expect(() => actions.removeAt("items", 10)).toThrow();
        expect(() => actions.removeAt("items", 0.5)).toThrow();
    });

    it("rejects non-finite numbers", () => {
        expect(() => actions.set("counter", NaN)).toThrow();
        expect(() => actions.set("counter", Infinity)).toThrow();
    });

    it("rejects non-serializable values", () => {
        expect(() => actions.set("query", undefined)).toThrow();
        expect(() => actions.append("items", () => {})).toThrow();
        expect(() => actions.append("items", new Date())).toThrow();
    });

    it("rejects circular objects", () => {
        const value: Record<string, unknown> = {};

        value.self = value;

        expect(() => actions.append("items", value)).toThrow();
    });

    it("preserves state after a failed action", () => {
        const previous = siteStore.getState();

        expect(() => actions.set("counter", "invalid")).toThrow();
        expect(siteStore.getState()).toBe(previous);
    });
});