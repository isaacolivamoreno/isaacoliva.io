import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Custom domain isaacoliva.io, so the site is served from the apex.
// Do not set a repository subpath here.
export default defineConfig({
  site: "https://isaacoliva.io",
  base: "/",
  output: "static",
  trailingSlash: "always",
  redirects: {
    "/projects/sfpark": "/projects/sfparkpredict/",
  },
  integrations: [sitemap({ filter: (page) => !page.includes("/wishlist") })],
});
