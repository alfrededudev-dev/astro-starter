import {beforeEach, afterEach, describe, expect, it, vi} from "vitest";

vi.mock("@/store/state.json", () => ({
    default: {
        menuOpen: {
            type: "boolean",
            default: false,
            persistence: "none",
        },
        counter: {
            type: "number",
            default: 0,
            persistence: "local",
        },
        query: {
            type: "string",
            default: "",
            persistence: "session",
        },
        items: {
            type: "array",
            default: [],
            persistence: "local",
        },
    },
}));

import { actions } from "@/core/store/actions";

import {siteStore, getInitialState,} from "@/core/store/store";
import {initializePersistence, disposePersistence, getStorageKey,} from "@/core/store/persistence";

beforeEach(() => {
    disposePersistence();

    localStorage.clear();
    sessionStorage.clear();

    siteStore.setState({state: getInitialState(),});
});

afterEach(() => {
    disposePersistence();
    vi.restoreAllMocks();
});

describe("Persistence", () => {
    it("stores local properties", () => {
        initializePersistence();

        actions.set("counter", 10);

        expect(localStorage.getItem(getStorageKey("counter"))).toBe("10");
    });

    it("stores session properties", () => {
        initializePersistence();

        actions.set("query", "Hello");

        expect(sessionStorage.getItem(getStorageKey("query"))).toBe('"Hello"');
    });

    it("does not persist memory properties", () => {
        initializePersistence();

        actions.toggle("menuOpen");

        expect(localStorage.getItem(getStorageKey("menuOpen"))).toBeNull();
        expect(sessionStorage.getItem(getStorageKey("menuOpen"))).toBeNull();
    });

    it("uses the correct storage", () => {
        initializePersistence();

        actions.set("counter", 10);
        actions.set("query", "Hello");

        expect(sessionStorage.getItem(getStorageKey("counter"))).toBeNull();

        expect(localStorage.getItem(getStorageKey("query"))).toBeNull();
    });

    it("restores local values", () => {
        localStorage.setItem(getStorageKey("counter"), "25",);

        initializePersistence();

        expect(actions.get("counter")).toBe(25);
    });

    it("restores session values", () => {
        sessionStorage.setItem(getStorageKey("query"), '"Restored"',);

        initializePersistence();

        expect(actions.get("query")).toBe("Restored");
    });

    it("restores arrays", () => {
        localStorage.setItem(getStorageKey("items"), JSON.stringify(["a", "b"]),);

        initializePersistence();

        expect(actions.get("items")).toEqual(["a", "b",]);
    });

    it("ignores corrupted JSON", () => {
        localStorage.setItem(getStorageKey("counter"), "{invalid",);

        initializePersistence();

        expect(actions.get("counter")).toBe(0);
    });

    it("ignores incompatible types", () => {
        localStorage.setItem(getStorageKey("counter"), '"invalid"',);
        initializePersistence();
        expect(actions.get("counter")).toBe(0);
        expect(localStorage.getItem(getStorageKey("counter"))).toBeNull();
    });

    it("updates storage after reset", () => {
        initializePersistence();

        actions.set("counter", 25);
        actions.reset("counter");

        expect(localStorage.getItem(getStorageKey("counter"))).toBe("0");
    });

    it("persists array operations", () => {
        initializePersistence();

        actions.append("items", "a");
        actions.append("items", "b");
        actions.removeAt("items", 0);

        expect(localStorage.getItem(getStorageKey("items"))).toBe('["b"]');
    });

    it("removes obsolete properties", () => {
        localStorage.setItem(getStorageKey("deletedProperty"), "true",);

        initializePersistence();

        expect(localStorage.getItem(getStorageKey("deletedProperty"))).toBeNull();
    });

    it("removes values from the wrong storage", () => {
        sessionStorage.setItem(getStorageKey("counter"), "25",);

        initializePersistence();

        expect(sessionStorage.getItem(getStorageKey("counter"))).toBeNull();
    });

    it("preserves unrelated storage keys", () => {
        localStorage.setItem("external-library", "value",);

        initializePersistence();

        expect(localStorage.getItem("external-library")).toBe("value");
    });

    it("initializes only once", () => {
        initializePersistence();

        const spy = vi.spyOn(Storage.prototype, "setItem",);

        initializePersistence();
        initializePersistence();

        actions.set("counter", 10);

        expect(spy).toHaveBeenCalledTimes(1);
    });

    it("does not write unchanged properties", () => {
        initializePersistence();

        const spy = vi.spyOn(Storage.prototype, "setItem",);

        actions.set("counter", 10);

        expect(spy).toHaveBeenCalledTimes(1);

        expect(spy).toHaveBeenCalledWith(getStorageKey("counter"), "10",);
    });

    it("works when storage writes fail", () => {
        initializePersistence();

        vi.spyOn(Storage.prototype, "setItem",).mockImplementation(() => {throw new Error("Quota exceeded");});

        expect(() => actions.set("counter", 10)).not.toThrow();
        expect(actions.get("counter")).toBe(10);
    });

    it("works when storage reads fail", () => {
        vi.spyOn(Storage.prototype, "getItem",).mockImplementation(() => {throw new Error("Access denied");});

        expect(() => initializePersistence()).not.toThrow();

        expect(actions.get("counter")).toBe(0);
    });

    it("stops persisting after disposal", () => {
        initializePersistence();

        actions.set("counter", 10);

        disposePersistence();

        actions.set("counter", 20);

        expect(localStorage.getItem(getStorageKey("counter"))).toBe("10");
    });
});