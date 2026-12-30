import {beforeEach, describe, expect, it, vi,} from "vitest";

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
import {executeAction, resolveEvents,} from "@/core/store/events";
import {siteStore, getInitialState,} from "@/core/store/store";

beforeEach(() => {siteStore.setState({state: getInitialState(),});});

describe("Event execution", () => {
    it("resolves literal arguments", () => {
        executeAction({action: "set", target: "counter", args: [{source: "literal", value: 10,},],});
        expect(actions.get("counter")).toBe(10);
    });

    it("resolves event arguments", () => {
        executeAction({action: "set", target: "query", args: [{source: "event", index: 0,},],}, ["Hello"],);

        expect(actions.get("query")).toBe("Hello");
    });

    it("resolves state arguments", () => {
        actions.set("query", "Hello");

        executeAction({action: "set", target: "savedQuery", args: [{source: "state", key: "query",}],});

        expect(actions.get("savedQuery")).toBe("Hello");
    });

    it("executes multiple actions", () => {
        const events = resolveEvents({
            onClick: [
                {action: "set", target: "menuOpen", args: [{source: "literal", value: false,},],},
                {action: "set", target: "modalOpen", args: [{source: "literal", value: true,},],},
            ],
        });

        events.onClick();

        expect(actions.get("menuOpen")).toBe(false);
        expect(actions.get("modalOpen")).toBe(true);
    });

    it("executes actions in the correct order", () => {
        const events = resolveEvents({
            onClick: [
                {action: "increment", target: "counter",},
                {action: "increment", target: "counter",},
                {action: "decrement", target: "counter",},
            ],
        });

        events.onClick();
        expect(actions.get("counter")).toBe(1);
    });

    it("reads state after the previous action", () => {
        const events = resolveEvents({
            onClick: [
                {action: "set", target: "query", args: [{source: "literal", value: "Updated",},],},
                {action: "set", target: "savedQuery", args: [{source: "state", key: "query",},],},
            ],
        });

        events.onClick();

        expect(actions.get("savedQuery")).toBe("Updated");
    });

    it("shares event arguments between actions", () => {
        const events = resolveEvents({
            onChange: [
                {action: "set", target: "query", args: [{source: "event", index: 0,},],},
                {action: "append", target: "items", args: [{source: "event", index: 0,},],},
            ],
        });

        events.onChange("Product");

        expect(actions.get("query")).toBe("Product");
        expect(actions.get("items")).toEqual(["Product",]);
    });

    it("rejects missing event arguments", () => {
        expect(() => executeAction({action: "set", target: "query", args: [{source: "event", index: 0,},],})).toThrow();
    });

    it("rejects missing state arguments", () => {
        expect(() => executeAction({action: "set", target: "query", args: [{source: "state", key: "unknown",},],})).toThrow();
    });

    it("rejects incorrect argument counts", () => {
        expect(() => {
            // @ts-expect-error Intentionally invalid action for runtime validation
            executeAction({ action: "set", target: "query" });
        }).toThrow();
    });

    it("stops execution after a failed action", () => {
        const events = resolveEvents({
            onClick: [
                {action: "increment", target: "counter",},
                {action: "toggle", target: "counter",},
                {action: "set", target: "modalOpen", args: [{source: "literal", value: true,},],},
            ],
        });

        expect(() => events.onClick()).toThrow();

        expect(actions.get("counter")).toBe(1);
        expect(actions.get("modalOpen")).toBe(false);
    });
});