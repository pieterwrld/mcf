"use client";

// Client-side cart, persisted in localStorage. Favorites/wishlist removed.
// Components read the cart and subscribe via the "mcf:store" window event.

export type CartItem = { id: number; size: string; qty: number };

const CART = "mcf_cart_v2";

function read(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const v = JSON.parse(localStorage.getItem(CART) || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
function write(items: CartItem[]) {
  localStorage.setItem(CART, JSON.stringify(items));
  window.dispatchEvent(new Event("mcf:store"));
}

export function cartItems(): CartItem[] {
  return read();
}
export function cartCount(): number {
  return read().reduce((a, b) => a + b.qty, 0);
}
export function addToCart(id: number, size: string, qty = 1) {
  const items = read();
  const existing = items.find((i) => i.id === id && i.size === size);
  if (existing) existing.qty += qty;
  else items.push({ id, size, qty });
  write(items);
}
export function setQty(id: number, size: string, qty: number) {
  let items = read();
  if (qty <= 0) items = items.filter((i) => !(i.id === id && i.size === size));
  else {
    const it = items.find((i) => i.id === id && i.size === size);
    if (it) it.qty = qty;
  }
  write(items);
}
export function removeFromCart(id: number, size: string) {
  write(read().filter((i) => !(i.id === id && i.size === size)));
}

export function subscribe(fn: () => void): () => void {
  window.addEventListener("mcf:store", fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener("mcf:store", fn);
    window.removeEventListener("storage", fn);
  };
}

// Cart drawer open/close signalling.
export function openCart() {
  window.dispatchEvent(new Event("mcf:cart-open"));
}
export function onOpenCart(fn: () => void): () => void {
  window.addEventListener("mcf:cart-open", fn);
  return () => window.removeEventListener("mcf:cart-open", fn);
}
