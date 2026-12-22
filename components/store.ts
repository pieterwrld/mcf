"use client";

// Lightweight client-side cart + wishlist state, persisted in localStorage.
// Components read counts and subscribe via the custom "mcf:store" window event.

const CART = "mcf_cart";
const WISH = "mcf_wish";

function read(key: string): Record<string, number> {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(key) || "{}") || {};
  } catch {
    return {};
  }
}
function write(key: string, val: Record<string, number>) {
  localStorage.setItem(key, JSON.stringify(val));
  window.dispatchEvent(new Event("mcf:store"));
}

export function cartCount(): number {
  return Object.values(read(CART)).reduce((a, b) => a + b, 0);
}
export function wishCount(): number {
  return Object.keys(read(WISH)).length;
}
export function addToCart(id: number, qty = 1) {
  const c = read(CART);
  c[id] = (c[id] || 0) + qty;
  write(CART, c);
}
export function isWished(id: number): boolean {
  return !!read(WISH)[id];
}
export function toggleWish(id: number): boolean {
  const w = read(WISH);
  if (w[id]) {
    delete w[id];
    write(WISH, w);
    return false;
  }
  w[id] = 1;
  write(WISH, w);
  return true;
}

export function subscribe(fn: () => void): () => void {
  window.addEventListener("mcf:store", fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener("mcf:store", fn);
    window.removeEventListener("storage", fn);
  };
}
