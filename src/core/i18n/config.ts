import type { AstroUserConfig } from "astro";
import type { I18nConfig } from "./types";
import { validateI18nConfig } from "./validation";

export function createI18nConfig(config: I18nConfig): AstroUserConfig<never>["i18n"] {
    validateI18nConfig(config);
    if (!config.enabled) return undefined;

    return {
        defaultLocale: config.defaultLocale,
        locales: config.locales.map(locale => locale.code),
        routing: {
            prefixDefaultLocale: config.routing.prefixDefaultLocale,
            ...(config.routing.prefixDefaultLocale ? { redirectToDefaultLocale: config.routing.redirectToDefaultLocale } : {}),
            fallbackType: config.routing.fallbackType,
        },
        fallback: config.fallback,
    };
}