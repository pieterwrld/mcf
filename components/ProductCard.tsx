"use client";

import Link from "next/link";
import type { Product } from "./data";
import { eur, pct, sizesFor } from "./lib";

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const discount = pct(p);
  const sizes = sizesFor(p.g);
  const shown = sizes.slice(0, 6);
  const href = `/product/${p.id}`;
  return (
    <article className="card">
      <Link href={href} className="card-img" aria-label={p.name}>
        {p.on_sale && discount > 0 && <span className="sale-badge">-{discount}%</span>}
        <img src={`/${p.img}`} alt={p.name} loading={eager ? "eager" : "lazy"} decoding="async" />
        <span className="card-quick">Bekijk product</span>
      </Link>
      <div className="card-body">
        <div className="card-brand">{p.brand}</div>
        <Link href={href} className="card-name">{p.name}</Link>
        <div className="card-sizes" aria-label="Beschikbare maten">
          {shown.map((s) => <span key={s} className="sz">{s}</span>)}
          {sizes.length > shown.length && <span className="sz sz-more">+{sizes.length - shown.length}</span>}
        </div>
        <div className="card-price">
          {p.on_sale ? (
            <>
              <span className="now">{eur(p.price)}</span>
              <span className="was">{eur(p.regular)}</span>
            </>
          ) : (
            <span>{eur(p.price)}</span>
          )}
        </div>
        {p.on_sale && <span className="card-urgency">Tijdelijke aanbieding</span>}
      </div>
    </article>
  );
}
