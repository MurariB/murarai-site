// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://aiwithmurari.com",
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
});
