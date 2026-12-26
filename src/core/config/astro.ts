import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import node from "@astrojs/node";
import stylex from "@stylexjs/unplugin";
import seo from "@martindev1902/astro-seo/integration";
import type { SeoConfig } from "@martindev1902/astro-seo";
import { createI18nConfig } from "@/core/i18n/config";
import { siteConfig } from "@/config/site";
import { fileURLToPath } from "node:url";

const srcDir = fileURLToPath(
    new URL("./src/", import.meta.url)
);

export function createProjectConfig() {
    const {renderingMode, url: site, i18n: i18nConfig} = siteConfig;

    if (!["static", "hybrid", "server"].includes(renderingMode)) throw new Error(`Invalid rendering mode: ${renderingMode}`);

    const isPreview = siteConfig.preview.enabled;
    const isBuild = process.argv.includes("build");

    const environment = isPreview ? "preview" : isBuild ? "production" : "development";

    if (isBuild && !isPreview) {
        if (!site) throw new Error("Site URL is required for production builds.");

        const hostname = new URL(site).hostname.toLowerCase();

        if (
            hostname === "localhost" ||
            hostname === "127.0.0.1" ||
            hostname === "::1" ||
            hostname === "[::1]" ||
            hostname.endsWith(".localhost")
        ) throw new Error("Site URL must not use localhost for production builds.");
    }

    const seoConfig: SeoConfig = {
        ...siteConfig.seo,

        site: {
            ...siteConfig.seo.site,
            defaultLocale: i18nConfig.defaultLocale
        }
    };

    return defineConfig<never>({
        site,
        output: renderingMode === "server" ? "server" : "static",
        adapter: renderingMode !== "static" ? node({ mode: "standalone" }) : undefined,
        i18n: createI18nConfig(i18nConfig),
        devToolbar: {enabled: false},
        integrations: [
            {
                name: "site-config-watcher",
                hooks: {
                    "astro:config:setup": ({ addWatchFile }) => addWatchFile(new URL("../../../site.config.json", import.meta.url))
                }
            },

            react(),
            seo(seoConfig, {...siteConfig.seoIntegration, environment})
        ],
        server: {
            port: siteConfig.devServer.port,
        },
        vite: {
            server: {
                strictPort: true,
            },
            plugins: [
                stylex.vite({useCSSLayers: true, runtimeInjection: false, aliases:{"@/*": [`${srcDir}`]}})
            ]
        }
    });
}