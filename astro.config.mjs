// Luther's World build settings.
// Pages keep their .html files (clean addresses like /words are handled by
// Cloudflare: html_handling in wrangler.jsonc). Hosted on Cloudflare since Nov 2026.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://luthersworld.com",
  build: { format: "file" },
  compressHTML: false,
  trailingSlash: "ignore",
});
