// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://murarai.dev",
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
});
