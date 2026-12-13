import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import remarkPhotos from "./scripts/remark-photos.mjs";

export default defineConfig({
  site: "https://omoshola.me",
  output: "static",
  trailingSlash: "always",
  security: {
    checkOrigin: true,
    allowedDomains: [
      { hostname: "omoshola.me" },
      { hostname: "www.omoshola.me" },
      { hostname: "127.0.0.1", port: "4321" },
      { hostname: "localhost", port: "4321" },
    ],
  },
  adapter: vercel(),
  integrations: [
    mdx(),
    sitemap({filter: page => !/\/(search|newsletter|collaborate)(\/|$)/.test(new URL(page).pathname) && !page.endsWith("/404/")}),
  ],
  vite: {
    resolve: { alias: { "@": "/src" } },
    plugins: [tailwindcss()],
  },
  markdown: {
    remarkPlugins: [remarkPhotos],
    shikiConfig: {
      themes: {
        light: "min-light",
        dark: "night-owl",
      },
      wrap: true,
    },
  },
});
