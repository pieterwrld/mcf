import { PRODUCTS, BRANDS, type Product } from "./data";

// Euro formatting: "€ 199,95" (Dutch convention, comma decimals)
export function eur(n: number): string {
  return "€ " + n.toFixed(2).replace(".", ",").replace(",00", ",-");
}

// Discount percentage, rounded, e.g. 25
export function pct(p: Product): number {
  if (!p.on_sale || p.regular <= 0) return 0;
  return Math.round((1 - p.price / p.regular) * 100);
}

// Size options by category
export function sizesFor(cat: string): string[] {
  if (cat === "Sneakers") return ["39", "40", "41", "42", "43", "44", "45"];
  if (cat === "Accessoires") return ["One Size"];
  return ["S", "M", "L", "XL", "XXL"];
}

export const CATEGORIES = ["Sneakers", "Kleding", "Jassen", "Accessoires"] as const;

export const CAT_TAGLINE: Record<string, string> = {
  Sneakers: "Streetwear meets luxury",
  Kleding: "Premium essentials",
  Jassen: "Iconic outerwear",
  Accessoires: "De finishing touch",
};

// ---- navigation tree (built from product data) ----
export type NavSub = { label: string; img: string; count: number; cat: string };
export type NavGroup = { label: string; cat: string; img: string; count: number; subs: NavSub[] };

export function genderProducts(gender: "heren" | "dames"): Product[] {
  return PRODUCTS.filter((p) => (gender === "dames" ? p.dames : p.heren));
}

export function buildNav(gender: "heren" | "dames"): NavGroup[] {
  const items = genderProducts(gender);
  const groups: NavGroup[] = [];
  for (const cat of CATEGORIES) {
    const inCat = items.filter((p) => p.g === cat);
    if (!inCat.length) continue;
    const subMap = new Map<string, Product[]>();
    for (const p of inCat) {
      if (!subMap.has(p.sub)) subMap.set(p.sub, []);
      subMap.get(p.sub)!.push(p);
    }
    const subs: NavSub[] = [...subMap.entries()]
      .map(([label, ps]) => ({ label, img: ps[0].img, count: ps.length, cat }))
      .sort((a, b) => b.count - a.count);
    groups.push({ label: cat, cat, img: inCat[0].img, count: inCat.length, subs });
  }
  return groups;
}

export type BrandThumb = { brand: string; img: string; count: number };

export function brandThumbs(limit = 100): BrandThumb[] {
  return BRANDS.filter((b) => b !== "Overig")
    .map((b) => {
      const ps = PRODUCTS.filter((p) => p.brand === b);
      return { brand: b, img: ps[0]?.img ?? "", count: ps.length };
    })
    .slice(0, limit);
}
