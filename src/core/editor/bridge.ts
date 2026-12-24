import { siteConfig } from "@/config/site";

let initialized = false;

export function initEditorBridge() {
  if (!import.meta.env.DEV) return;
  if (!siteConfig.editor.enabled) return;
  if (initialized || window.parent === window) return;

  const editorOrigin = siteConfig.editor.origin;

  if (!editorOrigin) return;

  if (!URL.canParse(editorOrigin)) return;

  const url = new URL(editorOrigin);
  if (!["http:", "https:"].includes(url.protocol)) return;

  const origin = url.origin;
  initialized = true;

  let selected: HTMLElement | null = null;

  const allowedProperties = new Set([
    "font-size",
    "font-weight",
    "color",
    "background-color",
    "border-radius",
    "padding",
    "margin",
  ]);

  function sendSelection() {
    if (!selected?.isConnected) return;

    const computed = getComputedStyle(selected);

    const instance = selected.closest("[data-instance]");

    window.parent.postMessage(
      {
        type: "ELEMENT_SELECTED",

        payload: {
          component: instance?.getAttribute("data-component"),
          instanceId: instance?.getAttribute("data-instance"),
          part: selected.dataset.part,
          tag: selected.tagName.toLowerCase(),

          styles: {
            fontSize: computed.fontSize,
            fontWeight: computed.fontWeight,
            color: computed.color,
            backgroundColor: computed.backgroundColor,
            borderRadius: computed.borderRadius,
            padding: computed.padding,
            margin: computed.margin,
          },
        },
      },
      origin,
    );
  }

  document.addEventListener("astro:before-swap", () => {
    selected?.removeAttribute("data-editor-selected");
    selected = null;
  });

  document.addEventListener( "click", (event) => {
      if (!(event.target instanceof Element)) return;

      const element = event.target.closest<HTMLElement>("[data-part]");

      if (!element) return;

      event.preventDefault();
      event.stopImmediatePropagation();

      selected?.removeAttribute("data-editor-selected");

      selected = element;

      selected.setAttribute("data-editor-selected", "true");

      sendSelection();
    },
    true,
  );

  window.addEventListener("message", (event) => {
    if (event.origin !== origin) return;
    if (event.source !== window.parent) return;

    if (event.data?.type !== "UPDATE_STYLE") return;
    if (!selected) return;

    const { property, value } = event.data.payload ?? {};

    if (!allowedProperties.has(property)) return;
    if (typeof value !== "string") return;
    if (!CSS.supports(property, value)) return;

    selected.style.setProperty(property, value, "important");

    sendSelection();
  });

  function ensureStylesheet(): void {
    if (document.getElementById("cms-editor-styles")) return;

    const stylesheet = document.createElement("style");
    stylesheet.id = "cms-editor-styles";
    stylesheet.textContent = `[data-editor-selected="true"] { outline: 2px solid #2563eb !important; outline-offset: 2px; }`;

    document.head.appendChild(stylesheet);
  }

  ensureStylesheet();

  document.addEventListener("astro:page-load", ensureStylesheet);
}