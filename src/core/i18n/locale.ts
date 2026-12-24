import { siteConfig } from "@/config/site";
import type { LocaleDefinition } from "./types";

const config = siteConfig.i18n;

export const getDefaultLocale = (): string => config.defaultLocale;

export function getLocales(): LocaleDefinition[] {
    return config.enabled ? config.locales : config.locales.filter(locale => locale.code === config.defaultLocale);
}

export function getLocale(code?: string): LocaleDefinition {
    const locales = getLocales();

    const locale = locales.find(item => item.code === code) ?? locales.find(item => item.code === config.defaultLocale);

    if (!locale) throw new Error(`Default locale "${config.defaultLocale}" is not configured.`);

    return locale;
}

export function isMultilingual(): boolean {
    return config.enabled && getLocales().length > 1;
}