import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import node from "@astrojs/node";
import stylex from "@stylexjs/unplugin";
import { loadEnv } from "vite";
import seo from "@martindev1902/astro-seo/integration";
import type { SeoConfig } from "@martindev1902/astro-seo";
import type { AstroSeoIntegrationOptions } from "@martindev1902/astro-seo/integration";
import { createI18nConfig } from "@/core/i18n";
import type { I18nConfig } from "@/core/i18n";
import projectConfig from "../../config/project.json";
import i18nConfigJson from "../../config/i18n.json";
import seoConfigJson from "../../config/seo.json";
import seoIntegrationConfig from "../../config/seo-integration.json";

type RenderingMode = "static" | "hybrid" | "server";

export function createProjectConfig() {
    const renderingMode = projectConfig.renderingMode as RenderingMode;

    if (!["static", "hybrid", "server"].includes(renderingMode)) {
        throw new Error(`Invalid rendering mode: ${renderingMode}`);
    }

    const env = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");
    const site = process.env.SITE_URL || env.SITE_URL || undefined;
    const isPreview = (process.env.SITE_PREVIEW || env.SITE_PREVIEW) === "true";

    const isBuild = process.argv.includes("build");

    const environment = isPreview ? "preview" : isBuild ? "production" : "development";

    if (isBuild && !isPreview) {
        if (!site) throw new Error("SITE_URL is required for production builds.");

        const siteUrl = new URL(site);
        const hostname = siteUrl.hostname.toLowerCase();

        if (
            hostname === "localhost" ||
            hostname === "127.0.0.1" ||
            hostname === "::1" ||
            hostname === "[::1]" ||
            hostname.endsWith(".localhost")
        ) {
            throw new Error("SITE_URL must not use localhost for production builds.");
        }
    }

    const i18nConfig = i18nConfigJson as I18nConfig;

    const seoConfig: SeoConfig = {
        ...(seoConfigJson as SeoConfig),

        site: {
            ...seoConfigJson.site,
            defaultLocale: i18nConfig.defaultLocale,
        },
    };

    return defineConfig<never>({
        site,
        output: renderingMode === "server" ? "server" : "static",
        adapter: renderingMode !== "static" ? node({ mode: "standalone" }) : undefined,
        i18n: createI18nConfig(i18nConfig),
        devToolbar: {enabled: false,},
        integrations: [
            react(),
            seo(seoConfig, {...(seoIntegrationConfig as AstroSeoIntegrationOptions), environment,}),
        ],

        vite: {
            plugins: [
                stylex.vite({useCSSLayers: true, runtimeInjection: false,}),
            ],
        },
    });
}