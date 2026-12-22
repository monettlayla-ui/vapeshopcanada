import type { MetadataRoute } from "next";
import { absoluteUrl, seoConfig } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Private or useless-to-search pages: the cart, checkout, order endpoint and internal search results.
        // Also the endless sort and old tag variations of the shop, which only repeat the same products.
        disallow: ["/api/", "/cart", "/checkout", "/*?s=", "/*&s=", "/*orderby=", "/*?tag=", "/*&tag="],
      },
      // Crawlers that bring no visitors but use a lot of bandwidth.
      {
        userAgent: ["Bytespider", "PetalBot", "MJ12bot", "DotBot", "SemrushBot", "AhrefsBot"],
        disallow: "/",
      },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: seoConfig.url,
  };
}
