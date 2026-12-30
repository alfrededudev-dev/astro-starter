// @vitest-environment node

import {describe, expect, it, vi,} from "vitest";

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

import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { connect } from "@/core/store/connect";
import { actions } from "@/core/store/actions";
import { siteStore } from "@/core/store/store";

describe("Server-side rendering", () => {
    it("runs without browser APIs", () => {
        expect(typeof window).toBe("undefined");
        expect(typeof document).toBe("undefined");
    });

    it("allows reading initial state", () => {
        expect(actions.get("menuOpen")).toBe(false);
        expect(actions.get("counter")).toBe(0);
    });

    it("rejects server-side state mutations", () => {
        expect(() => actions.set("counter", 10)).toThrow();
        expect(() => actions.toggle("menuOpen")).toThrow();
        expect(() => actions.append("items", "item")).toThrow();
    });

    it("preserves initial state on the server", () => {
        expect(siteStore.getState().state).toEqual({
            menuOpen: false,
            modalOpen: false,
            counter: 0,
            query: "",
            savedQuery: "",
            items: [],
            settings: {
                theme: "light",
            },
        });
    });

    it("renders a static connected component", () => {
        const Text = connect(({ value }: { value: string }) => createElement("span", null, value));

        const html = renderToString(createElement(Text, {value: "Static text",}));

        expect(html).toBe("<span>Static text</span>");
    });

    it("renders a bound component", () => {
        const Text = connect(({ value }: { value: number }) => createElement("span", null, value));

        const html = renderToString(createElement(Text, {bindings: {value: "counter",},}));

        expect(html).toBe("<span>0</span>");
    });

    it("renders components with events", () => {
        const Button = connect(({ onClick }: { onClick?: () => void }) => createElement("button", { onClick }, "Toggle",));

        const html = renderToString(createElement(Button, {events: {onClick: {action: "toggle", target: "menuOpen"}}}));

        expect(html).toBe("<button>Toggle</button>");

        expect(actions.get("menuOpen")).toBe(false);
    });
});