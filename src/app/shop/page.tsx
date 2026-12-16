import type { Metadata } from "next";
import { Suspense } from "react";
import { getCategoryList } from "@/lib/products";
import { pageMetadata, snippet } from "@/lib/seo";
import { buildShopUrl } from "@/lib/shop-url";
import { categoryIntro, isThinCategory } from "@/lib/category-copy";
import { Header } from "@/components/layout/Header";
import { FloatingCartButton } from "@/components/ui/FloatingCartButton";
import { ShopContent } from "@/components/shop/ShopContent";
import { ShopSkeleton } from "@/components/shop/ShopSkeleton";

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export async function generateMetadata({ searchParams }: PageProps<"/shop">): Promise<Metadata> {
  const sp = await searchParams;
  const category = first(sp.category) ?? "";
  const search = (first(sp.s) ?? "").trim();
  const page = Math.max(1, parseInt(first(sp.page) ?? "1", 10) || 1);

  // Internal search results are not useful in Google.
  if (search) {
    return pageMetadata({
      title: "Search results",
      description: "Search results at Vape Shop Canada.",
      path: "/shop",
      noindex: true,
    });
  }

  const info = category ? (await getCategoryList()).find((c) => c.slug === category) : undefined;
  const name = info?.name;
  const suffix = page > 1 ? ` - Page ${page}` : "";
  const path = buildShopUrl({ category: name ? category : undefined, page });

  if (info && name) {
    return pageMetadata({
      title: `${name} in Canada - Buy Online${suffix}`,
      description: snippet(`${categoryIntro(info.slug, name, info.count)} ${info.count} products, delivered across Canada.${suffix}`),
      path,
      noindex: isThinCategory(info.slug, info.count),
    });
  }
  return pageMetadata({
    title: `Shop All Vapes, E-Liquids & Pods${suffix}`,
    description: `Browse every vape, disposable, pod, e-liquid and accessory at Vape Shop Canada. Filter by brand and category with fast Canada-wide delivery.${suffix}`,
    path,
  });
}

export default function ShopPage({ searchParams }: PageProps<"/shop">) {
  return (
    <>
      <Header variant="solid" />
      <main>
        {/* The URL (?category, ?s, ?page) is only known per request, so stream it in. */}
        <Suspense fallback={<ShopSkeleton />}>
          <ShopContent searchParams={searchParams} />
        </Suspense>
      </main>
      <FloatingCartButton />
    </>
  );
}
