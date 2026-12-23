import configJson from "@/config/i18n.json";
import type {I18nConfig, LocaleDefinition,} from "./types";

const config = configJson as I18nConfig;

export const getDefaultLocale = (): string => config.defaultLocale;


export function getLocales(): LocaleDefinition[] {
    return config.enabled ? config.locales : config.locales.filter((locale) => locale.code === config.defaultLocale);
}

export function getLocale(code?: string): LocaleDefinition {
    const locales = getLocales();

    const locale = locales.find((item) => item.code === code) ??
        locales.find((item) => item.code === config.defaultLocale);

    if (!locale) throw new Error(`Default locale "${config.defaultLocale}" is not configured.`);

    return locale;
}

export function isMultilingual(): boolean {
    return config.enabled && getLocales().length > 1;
}