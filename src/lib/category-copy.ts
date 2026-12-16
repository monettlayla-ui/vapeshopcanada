/** Categories that only repeat products found elsewhere, or hold too few products to be useful in search. */
const UTILITY_CATEGORIES = new Set(["new-products", "newest-products", "best-selling-products", "sale", "bulk"]);

export function isThinCategory(slug: string, count: number): boolean {
  return UTILITY_CATEGORIES.has(slug) || count < 3;
}

const CUSTOM: Record<string, string> = {
  "disposable-vapes":
    "Disposable vapes are ready to use straight out of the box: no refilling, no charging setup and no coils to change. Browse our full range of disposable vapes in Canada from brands such as Geek Bar, Bimo, Airmez and HQD, in a wide choice of flavours and puff counts.",
  "e-liquids":
    "Find e-liquids for refillable pod systems and tanks, from nicotine salt bottles to shortfills. Every e-liquid is shipped across Canada from Vape Shop Canada, and each product page lists the flavour, bottle size and strength.",
  "geek-bar":
    "Geek Bar disposable vapes are one of the most searched disposable brands in Canada. Shop the Geek Bar range here, pick your flavour and have it delivered across Canada.",
  "vape-devices":
    "Shop refillable vape devices, pod systems and starter hardware. Each device page lists its battery size, power output and what is in the box.",
  accessories: "Replacement parts, chargers and accessories for your vape device and vaping setup, all in one place.",
  "prefilled-pods": "Prefilled pods for compatible pod systems. Choose your flavour and strength and have them delivered across Canada.",
  "replacement-pods": "Replacement pods and cartridges for popular pod systems, shipped across Canada.",
  "vape-coils": "Replacement coils for popular vape tanks and pod systems. Check the coil resistance on each product page to match your device.",
};

/** Short introduction shown above the products on a category page (first page only). */
export function categoryIntro(slug: string, name: string, count: number): string {
  return (
    CUSTOM[slug] ??
    `Shop ${name} at Vape Shop Canada. We currently list ${count} ${count === 1 ? "product" : "products"} in this range, each with clear pricing in Canadian dollars and delivery across Canada.`
  );
}
