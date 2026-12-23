export function initStylexDev(): void {
    if (!import.meta.env.DEV) return;

    let styles: HTMLElement | null = null;

    document.addEventListener("astro:before-swap", () => {
        styles = document.getElementById("__stylex_virtual__");
    });

    document.addEventListener("astro:after-swap", () => {
        if (styles && !styles.isConnected) document.head.appendChild(styles);

        styles = null;
    });
}