import type { Product } from "./data";

// Euro formatting: "€ 199,95" (Dutch convention, comma decimals)
export function eur(n: number): string {
  return "€ " + n.toFixed(2).replace(".", ",");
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
