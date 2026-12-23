"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, type Product } from "./data";
import { eur, pct, sizesFor } from "./lib";
import { addToCart, openCart } from "./store";
import ProductCarousel from "./ProductCarousel";
import PayBadges from "./PayBadges";
import WhyMarca from "./WhyMarca";
import {
  IconTruck, IconShield, IconReturn, IconCheck,
} from "./icons";

const CAT_SLUG: Record<string, string> = { Sneakers: "sneakers", Kleding: "kleding", Jassen: "jassen", Accessoires: "accessoires" };

const WINTER = new Set(["Jassen", "Truien & Hoodies"]);
const SUMMER = new Set(["Shorts"]);
function seasonClash(a: string, b: string) {
  return (WINTER.has(a) && SUMMER.has(b)) || (SUMMER.has(a) && WINTER.has(b));
}

const USPS = [
  { ic: <IconTruck size={20} />, t: "Gratis verzending", s: "Vanaf € 100, in 2 tot 5 dagen" },
  { ic: <IconShield size={20} />, t: "Veilig betalen", s: "iDEAL, Bancontact & meer" },
  { ic: <IconReturn size={20} />, t: "14 dagen retour", s: "Niet goed, geld terug" },
];

const COLORS: Record<string, string> = {
  black: "Black", zwart: "Zwart", white: "White", wit: "Wit", grey: "Grey", gray: "Grey", grijs: "Grijs",
  bleu: "Bleu", blue: "Blue", blauw: "Blauw", navy: "Navy", brown: "Brown", bruin: "Bruin", beige: "Beige",
  cream: "Cream", crème: "Crème", creme: "Crème", khaki: "Khaki", olive: "Olive", green: "Green", groen: "Groen",
  red: "Red", rood: "Rood", pink: "Pink", roze: "Roze", silver: "Silver", gold: "Gold", noir: "Noir",
  blanc: "Blanc", sand: "Sand", antraciet: "Antraciet",
};

function colorOf(name: string): string | null {
  const toks = name.replace(/[/()]/g, " ").split(/\s+/).filter(Boolean);
  const found: string[] = [];
  for (let i = toks.length - 1; i >= 0; i--) {
    const c = COLORS[toks[i].toLowerCase()];
    if (c) found.unshift(c);
    else if (found.length) break;
  }
  return found.length ? found.join(" ") : null;
}

function Accordion({ title, children, open }: { title: string; children: React.ReactNode; open?: boolean }) {
  const [o, setO] = useState(!!open);
  return (
    <div className={`acc${o ? " open" : ""}`}>
      <button className="acc-head" onClick={() => setO((v) => !v)} aria-expanded={o}>
        {title}<span className="pm">+</span>
      </button>
      <div className="acc-body"><div className="acc-body-inner">{children}</div></div>
    </div>
  );
}

export default function ProductPage({ product, related }: { product: Product; related: Product[] }) {
  const sizes = sizesFor(product.g);
  const [size, setSize] = useState(sizes[Math.min(1, sizes.length - 1)]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const discount = pct(product);
  const isShoe = product.g === "Sneakers";
  const color = colorOf(product.name);
  const buyRef = useRef<HTMLDivElement>(null);
  const [showSticky, setShowSticky] = useState(false);
  const addTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // cross-sell: same brand (other category) first, then same category, never a season clash
  const combineWith = useMemo(() => {
    const seen = new Set<number>([product.id]);
    const out: Product[] = [];
    const push = (p: Product) => {
      if (seen.has(p.id) || seasonClash(product.sub, p.sub)) return;
      seen.add(p.id); out.push(p);
    };
    PRODUCTS.filter((p) => p.brand === product.brand && p.g !== product.g).forEach(push);
    related.forEach(push);
    PRODUCTS.filter((p) => p.g === product.g).forEach(push);
    PRODUCTS.forEach(push);
    return out.slice(0, 10);
  }, [product, related]);

  const alsoViewed = useMemo(() => {
    const excl = new Set<number>([product.id, ...combineWith.map((r) => r.id)]);
    return PRODUCTS.filter((p) => p.g === product.g && !excl.has(p.id) && !seasonClash(product.sub, p.sub)).slice(0, 10);
  }, [product, combineWith]);

  // sticky mobile add-to-cart: show once the main buy button scrolls out of view
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShowSticky(!e.isIntersecting), { rootMargin: "-40px 0px 0px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function add() {
    addToCart(product.id, size, qty);
    setAdded(true);
    openCart();
    if (addTimer.current) clearTimeout(addTimer.current);
    addTimer.current = setTimeout(() => setAdded(false), 2600);
  }

  return (
    <div className="pdp">
      <div className="wrap pdp-wrap">
        <nav className="breadcrumb" aria-label="Kruimelpad">
          <Link href="/">Home</Link><span>/</span>
          <Link href={`/collectie/${CAT_SLUG[product.g] ?? "alle"}`}>{product.g}</Link><span>/</span>
          {product.name}
        </nav>

        <div className="pdp-grid">
          <div className="gallery">
            <div className="gallery-thumbs">
              <div className="thumb active"><img src={`/${product.img}`} alt={product.name} /></div>
            </div>
            <div className="gallery-main">
              {product.on_sale && discount > 0 && <span className="sale-badge">-{discount}%</span>}
              <img src={`/${product.img}`} alt={product.name} fetchPriority="high" />
            </div>
          </div>

          <div className="pdp-info">
            <span className="eyebrow">{product.brand}</span>
            <h1>{product.name}</h1>

            <div className={`pdp-price${product.on_sale ? "" : " plain"}`}>
              <span className="now">{eur(product.price)}</span>
              {product.on_sale && <span className="was">{eur(product.regular)}</span>}
            </div>

            {product.on_sale && discount > 0 && (
              <div className="pdp-deal">
                <b>-{discount}% korting</b> — tijdelijke aanbieding, zolang de voorraad strekt.
              </div>
            )}

            {color && <div className="pdp-field"><span className="field-label">Kleur:</span> {color}</div>}

            <div className="field-label mt">Maat{isShoe ? " (EU)" : ""}</div>
            <div className="pdp-sizes">
              {sizes.map((s) => (
                <button key={s} className={`pdp-size${size === s ? " active" : ""}`} onClick={() => setSize(s)}>{s}</button>
              ))}
            </div>
            <p className="size-advice">Valt normaal. Twijfel je tussen twee maten? Kies de grotere maat.</p>

            <div className="stock-line"><span className="stock-dot" /> Op voorraad, klaar om te verzenden</div>

            <div className="postnl-strip">
              <span className="postnl-ic"><IconTruck size={17} /></span>
              <span>Voor 17:00 besteld, <b>morgen in huis</b></span>
            </div>

            <div className="buy-row" ref={buyRef}>
              <div className="qty">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Minder">−</button>
                <span>{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} aria-label="Meer">+</button>
              </div>
              <button className="btn btn-gold buy-btn" onClick={add}>In winkelmand · {eur(product.price * qty)}</button>
            </div>
            {added && <div className="added-note"><IconCheck size={16} /> Toegevoegd aan je winkelmand (maat {size})</div>}

            <div className="checkout-trust">
              <PayBadges />
              <span><IconShield size={14} /> Veilig afrekenen</span>
            </div>

            <div className="usp-grid">
              {USPS.map((u) => (
                <div className="usp" key={u.t}>{u.ic}<div><b>{u.t}</b><span>{u.s}</span></div></div>
              ))}
            </div>

            <Accordion title="Beschrijving" open>
              <p>De {product.name} van {product.brand} combineert tijdloos design met premium materialen. Een statement stuk dat moeiteloos opvalt en bij elke garderobe past.</p>
            </Accordion>
            <Accordion title="Verzending & retour">
              <p>Gratis verzending vanaf € 100 binnen Nederland en België. Besteld op werkdagen voor 17:00, dezelfde dag verzonden. Niet tevreden? 14 dagen bedenktijd en gratis retour.</p>
            </Accordion>
            <Accordion title="Maattabel">
              {isShoe ? (
                <table>
                  <thead><tr><th>Maat (EU)</th><th>Voetlengte</th></tr></thead>
                  <tbody>
                    <tr><td>40</td><td>25,0 cm</td></tr><tr><td>41</td><td>25,7 cm</td></tr>
                    <tr><td>42</td><td>26,3 cm</td></tr><tr><td>43</td><td>27,0 cm</td></tr><tr><td>44</td><td>27,7 cm</td></tr>
                  </tbody>
                </table>
              ) : (
                <table>
                  <thead><tr><th>Maat</th><th>Borstomvang</th></tr></thead>
                  <tbody>
                    <tr><td>S</td><td>88 – 94 cm</td></tr><tr><td>M</td><td>95 – 101 cm</td></tr>
                    <tr><td>L</td><td>102 – 108 cm</td></tr><tr><td>XL</td><td>109 – 115 cm</td></tr><tr><td>XXL</td><td>116 – 122 cm</td></tr>
                  </tbody>
                </table>
              )}
            </Accordion>
          </div>
        </div>

        {combineWith.length > 0 && (
          <div className="pdp-rel">
            <div className="sec-head left"><div><p className="eyebrow">Combineer met</p><h2>Past hier goed <span className="ital gold">bij</span></h2></div></div>
            <ProductCarousel products={combineWith} eager />
          </div>
        )}
        {alsoViewed.length > 0 && (
          <div className="pdp-rel">
            <div className="sec-head left"><div><p className="eyebrow">Ook interessant</p><h2>Anderen <span className="ital gold">bekeken ook</span></h2></div></div>
            <ProductCarousel products={alsoViewed} />
          </div>
        )}
      </div>

      <WhyMarca />

      <div className={`pdp-sticky${showSticky ? " show" : ""}`} aria-hidden={!showSticky}>
        <div className="pss-info">
          <span className="pss-name">{product.name}</span>
          <span className="pss-price">{eur(product.price * qty)}</span>
        </div>
        <button className="btn btn-gold" onClick={add}>In winkelmand</button>
      </div>
    </div>
  );
}
