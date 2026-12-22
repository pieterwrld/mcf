"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Product } from "./data";
import { eur, pct, sizesFor } from "./lib";
import { addToCart, isWished, toggleWish } from "./store";
import ProductCard from "./ProductCard";
import {
  IconTruck, IconClock, IconShield, IconReturn, IconStar,
  IconHeart, IconCheck,
} from "./icons";

function Stars() {
  return (
    <span className="stars">
      {Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={14} />)}
    </span>
  );
}

const USPS = [
  { ic: <IconTruck size={22} />, t: "Gratis verzending", s: "Vanaf € 100" },
  { ic: <IconClock size={22} />, t: "Snelle levering", s: "2 tot 5 werkdagen" },
  { ic: <IconShield size={22} />, t: "Veilig betalen", s: "iDEAL & meer" },
  { ic: <IconReturn size={22} />, t: "30 dagen retour", s: "Niet goed, geld terug" },
];

const PAY = ["iDEAL", "Bancontact", "VISA", "Mastercard", "Apple Pay"];

function Accordion({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [o, setO] = useState(!!open);
  return (
    <div className={`acc${o ? " open" : ""}`}>
      <button className="acc-head" onClick={() => setO((v) => !v)} aria-expanded={o}>
        {title}<span className="pm">+</span>
      </button>
      <div className="acc-body">
        <div className="acc-body-inner">{children}</div>
      </div>
    </div>
  );
}

export default function ProductPage({ product, related }: { product: Product; related: Product[] }) {
  const sizes = sizesFor(product.g);
  const [size, setSize] = useState(sizes[Math.min(1, sizes.length - 1)]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wished, setWished] = useState(false);
  const discount = pct(product);
  const isShoe = product.g === "Sneakers";

  useEffect(() => { setWished(isWished(product.id)); }, [product.id]);

  function add() {
    addToCart(product.id, qty);
    setAdded(true);
    window.clearTimeout((add as any)._t);
    (add as any)._t = window.setTimeout(() => setAdded(false), 2600);
  }

  return (
    <div className="pdp">
      <div className="wrap pdp-wrap">
        <nav className="breadcrumb" aria-label="Kruimelpad">
          <Link href="/">Home</Link><span>/</span>
          <Link href="/#shop">{product.g}</Link><span>/</span>
          {product.name}
        </nav>

        <div className="pdp-grid">
          {/* GALLERY */}
          <div className="gallery">
            <div className="gallery-thumbs">
              <div className="thumb active">
                <img src={`/${product.img}`} alt={product.name} />
              </div>
            </div>
            <div className="gallery-main">
              <img src={`/${product.img}`} alt={product.name} fetchPriority="high" />
            </div>
          </div>

          {/* INFO */}
          <div className="pdp-info">
            <span className="eyebrow">{product.brand}</span>
            <h1>{product.name}</h1>
            <div className={`pdp-price${product.on_sale ? "" : " plain"}`}>
              <span className="now">{eur(product.price)}</span>
              {product.on_sale && (
                <>
                  <span className="was">{eur(product.regular)}</span>
                  {discount > 0 && <span className="sale-badge" style={{ position: "static" }}>-{discount}%</span>}
                </>
              )}
            </div>
            <div className="pdp-trust"><Stars /> 4,8 · Trustpilot</div>

            <div className="field-label">Maat{isShoe ? " (EU)" : ""}</div>
            <div className="pdp-sizes">
              {sizes.map((s) => (
                <button key={s} className={`pdp-size${size === s ? " active" : ""}`} onClick={() => setSize(s)}>
                  {s}
                </button>
              ))}
            </div>

            <div className="field-label">Aantal</div>
            <div className="qty-row">
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Minder">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Meer">+</button>
              </div>
            </div>

            <button className="btn btn-gold btn-full" onClick={add}>In winkelmand · {eur(product.price * qty)}</button>
            {added && (
              <div className="added-note"><IconCheck size={16} /> Toegevoegd aan je winkelmand (maat {size})</div>
            )}

            <button
              className={`pdp-wish${wished ? " on" : ""}`}
              onClick={() => setWished(toggleWish(product.id))}
            >
              <IconHeart size={17} filled={wished} /> Voeg toe aan verlanglijst
            </button>

            <div className="usp-grid">
              {USPS.map((u) => (
                <div className="usp" key={u.t}>
                  {u.ic}
                  <div><b>{u.t}</b><span>{u.s}</span></div>
                </div>
              ))}
            </div>

            <Accordion title="Beschrijving" open>
              <p>
                De {product.name} van {product.brand} combineert tijdloos design met premium
                materialen. Een statement stuk dat moeiteloos opvalt en past bij elke garderobe.
              </p>
              <p>100% authentiek en zorgvuldig gecontroleerd door onze experts voordat het naar je onderweg gaat.</p>
            </Accordion>

            <Accordion title="Verzending & retour">
              <p>Gratis verzending vanaf € 100 binnen Nederland en België. Bestel je op werkdagen voor 17:00, dan gaat je pakket dezelfde dag nog de deur uit.</p>
              <p>Niet helemaal tevreden? Je hebt 30 dagen bedenktijd en retourneren is eenvoudig en gratis.</p>
            </Accordion>

            <Accordion title="Maattabel">
              {isShoe ? (
                <table>
                  <thead><tr><th>Maat (EU)</th><th>Voetlengte</th></tr></thead>
                  <tbody>
                    <tr><td>40</td><td>25,0 cm</td></tr>
                    <tr><td>41</td><td>25,7 cm</td></tr>
                    <tr><td>42</td><td>26,3 cm</td></tr>
                    <tr><td>43</td><td>27,0 cm</td></tr>
                    <tr><td>44</td><td>27,7 cm</td></tr>
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead><tr><th>Maat</th><th>Borstomvang</th></tr></thead>
                  <tbody>
                    <tr><td>S</td><td>88 – 94 cm</td></tr>
                    <tr><td>M</td><td>95 – 101 cm</td></tr>
                    <tr><td>L</td><td>102 – 108 cm</td></tr>
                    <tr><td>XL</td><td>109 – 115 cm</td></tr>
                    <tr><td>XXL</td><td>116 – 122 cm</td></tr>
                  </tbody>
                </table>
              )}
            </Accordion>

            <div className="pdp-paybar">
              <div className="pay-icons">
                {PAY.map((p) => <span key={p} className="pay">{p}</span>)}
              </div>
              <span>Veilig betaald met iDEAL, Bancontact &amp; meer</span>
            </div>
          </div>
        </div>

        {/* RELATED */}
        {related.length > 0 && (
          <div className="related sec-tight">
            <div className="sec-head rv" style={{ marginBottom: 28, textAlign: "left" }}>
              <h2 style={{ fontSize: "clamp(24px,3vw,34px)" }}>Bekijk ook</h2>
            </div>
            <div className="related-track">
              {related.map((p) => <ProductCard key={p.id} p={p} eager />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
