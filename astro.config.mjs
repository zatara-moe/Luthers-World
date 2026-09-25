// Luther's World build settings.
// Pages keep their .html files (clean addresses like /words are handled by Vercel).
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://luthersworld.com",
  build: { format: "file" },
  compressHTML: false,
  trailingSlash: "ignore",
});
