// @ts-check
import { defineConfig } from "astro/config";

import preact from "@astrojs/preact";

import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
    devToolbar: {
        enabled: false
    },
    i18n: {
        locales: ["en", "ru"],
        defaultLocale: "en"
    },
    site: "https://cheeklist.fun",
    integrations: [preact(), sitemap()]
});
