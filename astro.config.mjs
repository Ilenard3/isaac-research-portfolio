import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://ilenard3.github.io",
  base: "/isaac-research-portfolio/",
  trailingSlash: "always",
  output: "static",
  build: {
    format: "directory",
  },
});