export type TextDirection = "ltr" | "rtl";

export interface LocaleDefinition {
    code: string;
    label: string;
    dir: TextDirection;
}

export interface I18nConfig {
    enabled: boolean;
    defaultLocale: string;
    locales: LocaleDefinition[];
    routing: {
        prefixDefaultLocale: boolean;
        redirectToDefaultLocale: boolean;
        fallbackType: "redirect" | "rewrite";
    };

    fallback: Record<string, string>;
}