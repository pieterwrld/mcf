"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "./data";
import { eur, pct } from "./lib";
import { isWished, toggleWish } from "./store";
import { IconHeart } from "./icons";

export default function ProductCard({ p, eager = false }: { p: Product; eager?: boolean }) {
  const [wished, setWished] = useState(false);
  useEffect(() => {
    setWished(isWished(p.id));
  }, [p.id]);

  const discount = pct(p);

  return (
    <article className="card">
      <Link href={`/product/${p.id}`} className="card-img" aria-label={p.name}>
        {p.on_sale && discount > 0 && <span className="sale-badge">-{discount}%</span>}
        <img
          src={`/${p.img}`}
          alt={p.name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </Link>
      <button
        className={`wish-btn${wished ? " on" : ""}`}
        aria-label="Voeg toe aan verlanglijst"
        onClick={() => setWished(toggleWish(p.id))}
      >
        <IconHeart size={17} filled={wished} />
      </button>
      <div className="card-body">
        <div className="card-brand">{p.brand}</div>
        <Link href={`/product/${p.id}`}>
          <h3 className="card-name">{p.name}</h3>
        </Link>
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
        <Link href={`/product/${p.id}`} className="card-cta">
          Bekijk product
        </Link>
      </div>
    </article>
  );
}
