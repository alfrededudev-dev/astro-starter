import type { I18nConfig } from "./types";

export function validateI18nConfig(config: I18nConfig): void {
    const codes = config.locales.map(locale => locale.code);
    const locales = new Set(codes);

    if (!codes.length) throw new Error("[i18n] At least one locale is required.");

    if (locales.size !== codes.length) throw new Error("[i18n] Duplicate locales.");

    if (!locales.has(config.defaultLocale)) {
        throw new Error(`[i18n] Default locale "${config.defaultLocale}" is not configured.`);
    }

    for (const locale of config.locales) {
        const canonicalCode = Intl.getCanonicalLocales(locale.code)[0];

        if (locale.code !== canonicalCode) {
            throw new Error(`[i18n] Locale "${locale.code}" must use canonical code "${canonicalCode}".`);
        }

        if (!locale.label.trim()) throw new Error(`[i18n] Missing label for "${locale.code}".`);

        if (!["ltr", "rtl"].includes(locale.dir)) {
            throw new Error(`[i18n] Invalid direction for "${locale.code}".`);
        }
    }

    for (const [source, target] of Object.entries(config.fallback)) {
        if (!locales.has(source) || !locales.has(target)) {
            throw new Error(`[i18n] Invalid fallback: "${source}" → "${target}".`);
        }

        const visited = new Set<string>();
        let current: string | undefined = source;

        while (current !== undefined) {
            if (visited.has(current)) throw new Error(`[i18n] Circular fallback for "${source}".`);

            visited.add(current);
            current = Object.hasOwn(config.fallback, current) ? config.fallback[current] : undefined;
        }
    }
}