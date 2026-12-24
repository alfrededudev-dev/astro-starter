import config from "../../site.config.json";

import type { I18nConfig } from "@/core/i18n/types";
import type { SeoConfig } from "@martindev1902/astro-seo";
import type { AstroSeoIntegrationOptions } from "@martindev1902/astro-seo/integration";

export type RenderingMode = "static" | "hybrid" | "server";

export interface SiteConfig {
    schemaVersion: number;
    id: string | null;
    name: string;
    description: string;
    url: string;
    renderingMode: RenderingMode;
    devServer: {
        port: number;
    };
    i18n: I18nConfig;
    seo: Omit<SeoConfig, "site"> & { site: NonNullable<SeoConfig["site"]>; };
    seoIntegration: AstroSeoIntegrationOptions;
    preview: {
        enabled: boolean;
    };

    editor: {
        enabled: boolean;
        origin: string;
    };
}

export const siteConfig = config as SiteConfig;