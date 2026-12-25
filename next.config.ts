import type { NextConfig } from "next";
import removedRedirects from "./src/lib/removed-redirects.json";

const nextConfig: NextConfig = {
  // Metadata here is static and already in the prerendered HTML. The default bot list forces a live
  // re-render for crawlers like Google-InspectionTool and Bingbot, which currently returns a 500 on
  // Cloudflare Workers. A pattern that matches nothing keeps every bot on the prerendered page.
  htmlLimitedBots: /NoBotShouldMatchThisPattern/,
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Product images never change once scraped: let browsers and the CDN keep them for a year.
  images: { minimumCacheTTL: 60 * 60 * 24 * 365 },
  // Deleted products: send visitors and Google to the closest live category instead of a dead page.
  // Old WooCommerce style addresses from the previous shop are mapped to the matching shop pages.
  async redirects() {
    const removed = Object.entries(removedRedirects as Record<string, string>).map(([slug, category]) => ({
      source: `/product/${slug}`,
      destination: `/shop?category=${category}`,
      permanent: true,
    }));
    return [
      // Any *.vercel.app address (deployment or preview) goes to the one real domain, so crawlers never keep a copy.
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.vercel\\.app" }],
        destination: "https://www.vapesshopcanada.com/:path*",
        permanent: true,
      },
      // The bare domain and any *.workers.dev address go to www, so there is only one copy of the site.
      {
        source: "/:path*",
        has: [{ type: "host", value: "vapesshopcanada.com" }],
        destination: "https://www.vapesshopcanada.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "(?<sub>.*)\\.workers\\.dev" }],
        destination: "https://www.vapesshopcanada.com/:path*",
        permanent: true,
      },
      // Old tag addresses just show the whole shop: redirect instead of rendering the page again.
      { source: "/shop", has: [{ type: "query", key: "tag" }], destination: "/shop", permanent: true },
      ...removed,
      { source: "/product-category/:slug", destination: "/shop?category=:slug", permanent: true },
      { source: "/product-category/:parent/:slug", destination: "/shop?category=:slug", permanent: true },
      { source: "/product-tag/:path*", destination: "/shop", permanent: true },
      { source: "/products", destination: "/shop", permanent: true },
      { source: "/products/:slug", destination: "/product/:slug", permanent: true },
      { source: "/my-account/:path*", destination: "/", permanent: true },
      { source: "/wishlist", destination: "/shop", permanent: true },
    ];
  },
  async headers() {
    const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];
    return [
      // /shop is generated per URL from fixed data: let the CDN keep each address for a day so
      // repeat visits and bots do not run the function again.
      {
        source: "/shop",
        headers: [{ key: "Cache-Control", value: "public, max-age=0, s-maxage=86400, stale-while-revalidate=604800" }],
      },
      { source: "/images/:path*", headers: immutable },
      { source: "/vapesshopaustralia/categories/:path*/images/:file*", headers: immutable },
    ];
  },
  // The shop page reads the product JSON files at request time, so ship them with the server
  // bundle on Vercel (the images are served from the CDN and are not included).
  outputFileTracingIncludes: {
    "/*": ["./public/vapesshopaustralia/**/*.json"],
  },
  // Images are served from the CDN, never read by a function: keep them out of every server bundle.
  outputFileTracingExcludes: {
    "/*": ["./public/**/*.webp", "./public/**/*.jpg", "./public/**/*.png"],
  },
  turbopack: {
    // Only watch this project's folder (not other projects on the Desktop).
    root: process.cwd(),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
