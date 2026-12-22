"use client";

import Link from "next/link";
import type { Product } from "./data";
import { eur, pct } from "./lib";

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const discount = pct(p);
  return (
    <Link href={`/product/${p.id}`} className="card" aria-label={p.name}>
      <div className="card-img">
        {p.on_sale && discount > 0 && <span className="sale-badge">-{discount}%</span>}
        <img src={`/${p.img}`} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" />
      </div>
      <div className="card-body">
        <div className="card-brand">{p.brand}</div>
        <h3 className="card-name">{p.name}</h3>
        <div className="card-price">
          {p.on_sale ? (
            <>
              <span className="was">{eur(p.regular)}</span>
              <span className="now">{eur(p.price)}</span>
            </>
          ) : (
            <span>{eur(p.price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
