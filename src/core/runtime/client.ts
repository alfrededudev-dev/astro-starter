import { initStylexDev } from "../styles/stylex-dev";

export function initClient(): void {
    if (import.meta.env.DEV) {
        initStylexDev();

        if (window.parent !== window) {
            import("../editor/bridge").then(({ initEditorBridge }) => initEditorBridge());
        }
    }
}