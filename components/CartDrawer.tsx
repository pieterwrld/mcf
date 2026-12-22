"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PRODUCTS } from "./data";
import { eur } from "./lib";
import { cartItems, setQty, removeFromCart, subscribe, onOpenCart, type CartItem } from "./store";
import { IconClose, IconCart } from "./icons";

const byId = (id: number) => PRODUCTS.find((p) => p.id === id);

export default function CartDrawer() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(cartItems());
    sync();
    const un1 = subscribe(sync);
    const un2 = onOpenCart(() => { sync(); setOpen(true); });
    return () => { un1(); un2(); };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const subtotal = items.reduce((a, it) => {
    const p = byId(it.id);
    return a + (p ? p.price * it.qty : 0);
  }, 0);
  const freeShip = subtotal >= 100 || items.length === 0;
  const toFree = Math.max(0, 100 - subtotal);

  return (
    <>
      <div className={`drawer-overlay${open ? " open" : ""}`} onClick={() => setOpen(false)} />
      <aside className={`cart-drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="drawer-top">
          <h3 className="cart-title">Winkelmand <span>({items.reduce((a, b) => a + b.qty, 0)})</span></h3>
          <button className="ic" aria-label="Sluiten" onClick={() => setOpen(false)}><IconClose /></button>
        </div>

        {items.length === 0 ? (
          <div className="cart-empty">
            <IconCart size={34} />
            <p>Je winkelmand is leeg.</p>
            <button className="btn btn-dark" onClick={() => setOpen(false)}>Verder winkelen</button>
          </div>
        ) : (
          <>
            <div className="cart-ship">
              {freeShip
                ? <span>🎉 Je komt in aanmerking voor <b>gratis verzending</b></span>
                : <span>Nog <b>{eur(toFree)}</b> tot gratis verzending</span>}
              <div className="cart-ship-bar"><i style={{ width: `${Math.min(100, (subtotal / 100) * 100)}%` }} /></div>
            </div>

            <div className="cart-items">
              {items.map((it) => {
                const p = byId(it.id);
                if (!p) return null;
                return (
                  <div className="cart-item" key={`${it.id}-${it.size}`}>
                    <Link href={`/product/${p.id}`} className="ci-img" onClick={() => setOpen(false)}>
                      <img src={`/${p.img}`} alt={p.name} />
                    </Link>
                    <div className="ci-info">
                      <div className="ci-brand">{p.brand}</div>
                      <Link href={`/product/${p.id}`} className="ci-name" onClick={() => setOpen(false)}>{p.name}</Link>
                      <div className="ci-meta">Maat: {it.size}</div>
                      <div className="ci-bottom">
                        <div className="qty small">
                          <button onClick={() => setQty(it.id, it.size, it.qty - 1)} aria-label="Minder">−</button>
                          <span>{it.qty}</span>
                          <button onClick={() => setQty(it.id, it.size, it.qty + 1)} aria-label="Meer">+</button>
                        </div>
                        <span className="ci-price">{eur(p.price * it.qty)}</span>
                      </div>
                    </div>
                    <button className="ci-remove" aria-label="Verwijderen" onClick={() => removeFromCart(it.id, it.size)}>
                      <IconClose size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cart-foot">
              <div className="cart-sub">
                <span>Subtotaal</span>
                <b>{eur(subtotal)}</b>
              </div>
              <p className="cart-note">Verzendkosten worden berekend bij het afrekenen.</p>
              <button className="btn btn-gold btn-full" onClick={() => alert("Dit is een demo-winkel. Afrekenen is niet actief.")}>
                Afrekenen
              </button>
              <button className="cart-cont" onClick={() => setOpen(false)}>Verder winkelen</button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
