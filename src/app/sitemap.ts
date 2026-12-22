import type { MetadataRoute } from "next";
import { getIndexableSlugs, getCategoryList } from "@/lib/products";
import { absoluteUrl } from "@/lib/seo";
import { isRepeatListing } from "@/lib/product-copy";
import { isThinCategory } from "@/lib/category-copy";
import { buildShopUrl } from "@/lib/shop-url";

/** Fixed date so the sitemap is generated once, not on every request. Update when the catalogue changes. */
const LAST_MODIFIED = new Date("2026-12-22");

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, categories] = await Promise.all([getIndexableSlugs(), getCategoryList()]);

  const pages: Entry[] = [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/shop"), changeFrequency: "daily", priority: 0.9 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/contact"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/faq"), changeFrequency: "monthly", priority: 0.5 },
    { url: absoluteUrl("/refund-policy"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/terms-conditions"), changeFrequency: "yearly", priority: 0.3 },
    { url: absoluteUrl("/privacy-policy"), changeFrequency: "yearly", priority: 0.3 },
  ];

  const categoryPages: Entry[] = categories
    .filter((c) => !isThinCategory(c.slug, c.count))
    .map((c) => ({
      url: absoluteUrl(buildShopUrl({ category: c.slug })),
      changeFrequency: "weekly",
      priority: 0.8,
    }));

  const productPages: Entry[] = slugs.filter((slug) => !isRepeatListing(slug)).map((slug) => ({
    url: absoluteUrl(`/product/${slug}`),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...pages, ...categoryPages, ...productPages].map((e) => ({ ...e, lastModified: LAST_MODIFIED }));
}
