"use client";

// Cross-component shop filter signalling: the nav drawer / category tiles set a
// desired filter, the homepage shop section listens and applies it.

export type ShopFilter = { cat?: string; brand?: string | null; sub?: string | null; sale?: boolean; gender?: "heren" | "dames" | null };

let pending: ShopFilter | null = null;

export function requestShopFilter(f: ShopFilter) {
  pending = f;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent<ShopFilter>("mcf:filter", { detail: f }));
  }
}

export function consumePendingFilter(): ShopFilter | null {
  const p = pending;
  pending = null;
  return p;
}

export function onShopFilter(fn: (f: ShopFilter) => void): () => void {
  const h = (e: Event) => fn((e as CustomEvent<ShopFilter>).detail);
  window.addEventListener("mcf:filter", h);
  return () => window.removeEventListener("mcf:filter", h);
}
