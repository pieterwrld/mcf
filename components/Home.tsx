"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS, BEST_IDS, BRANDS, CAT_IMG, type Product } from "./data";
import { eur, pct, sizesFor, CAT_TAGLINE, brandThumbs } from "./lib";
import ProductCard from "./ProductCard";
import ProductCarousel from "./ProductCarousel";
import { addToCart, openCart } from "./store";
import { consumePendingFilter, onShopFilter, type ShopFilter } from "./shop";
import {
  IconTruck, IconClock, IconShield, IconReturn, IconStar, IconArrow, IconCheck, IconTag, IconBox,
} from "./icons";

const TABS = ["Alle", "Sneakers", "Kleding", "Jassen", "Accessoires"];
const PER_PAGE = 8;
const find = (id: number) => PRODUCTS.find((p) => p.id === id)!;

const REVIEWS = [
  { t: "Snelle levering en de kwaliteit is echt top. Mijn Dior sneakers zitten perfect.", n: "Sanne V.", c: "Amsterdam" },
  { t: "Eindelijk een webshop die premium merken betaalbaar maakt. Zeker een aanrader.", n: "Youssef E.", c: "Rotterdam" },
  { t: "Keurig verpakt en precies zoals op de foto. Ik kom hier zeker terug.", n: "Lisa D.", c: "Utrecht" },
  { t: "Top klantenservice, ze dachten echt met me mee over de maat. Dik tevreden.", n: "Mitchell K.", c: "Den Haag" },
  { t: "De Moncler jas is prachtig. Voelt echt luxe en de pasvorm klopt helemaal.", n: "Fenna B.", c: "Eindhoven" },
  { t: "Binnen 2 dagen in huis en gratis verzonden. Service zoals het hoort.", n: "Deniz A.", c: "Groningen" },
];

function Stars({ size = 15 }: { size?: number }) {
  return <span className="stars">{Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={size} />)}</span>;
}

export default function Home() {
  const [cat, setCat] = useState("Alle");
  const [brand, setBrand] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [saleOnly, setSaleOnly] = useState(false);
  const [sort, setSort] = useState("rec");
  const [visible, setVisible] = useState(PER_PAGE);
  const shopRef = useRef<HTMLDivElement>(null);

  const hero = find(26869);
  const deal = find(35233);
  const [dealSize, setDealSize] = useState("42");
  const [news, setNews] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const bestsellers = useMemo(() => BEST_IDS.map(find), []);
  const newest = useMemo(() => [...PRODUCTS].sort((a, b) => b.id - a.id).slice(0, 12), []);
  const brandTiles = useMemo(() => brandThumbs(12), []);

  // apply filters requested from nav / tiles
  useEffect(() => {
    const apply = (f: ShopFilter | null) => {
      if (!f) return;
      if (f.cat !== undefined) setCat(f.cat || "Alle");
      setSub(f.sub ?? null);
      setBrand(f.brand ?? null);
      setSaleOnly(!!f.sale);
      setVisible(PER_PAGE);
      requestAnimationFrame(() => shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    apply(consumePendingFilter());
    return onShopFilter(apply);
  }, []);

  const catProducts = useMemo(() => {
    let list = cat === "Alle" ? PRODUCTS : PRODUCTS.filter((p) => p.g === cat);
    if (sub) list = list.filter((p) => p.sub === sub);
    if (saleOnly) list = list.filter((p) => p.on_sale);
    return list;
  }, [cat, sub, saleOnly]);

  const brandChips = useMemo(() => {
    const counts: Record<string, number> = {};
    catProducts.forEach((p) => { counts[p.brand] = (counts[p.brand] || 0) + 1; });
    return BRANDS.filter((b) => counts[b]).map((b) => ({ brand: b, n: counts[b] }));
  }, [catProducts]);

  const filtered = useMemo(() => {
    let list = brand ? catProducts.filter((p) => p.brand === brand) : catProducts.slice();
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "new") list.sort((a, b) => b.id - a.id);
    return list;
  }, [catProducts, brand, sort]);

  const filtersActive = cat !== "Alle" || brand !== null || sub !== null || saleOnly;

  function selectCat(c: string) { setCat(c); setBrand(null); setSub(null); setSaleOnly(false); setVisible(PER_PAGE); }
  function selectBrand(b: string) { setBrand((p) => (p === b ? null : b)); setVisible(PER_PAGE); }
  function goShop(f: ShopFilter) {
    setCat(f.cat || "Alle"); setSub(f.sub ?? null); setBrand(f.brand ?? null); setSaleOnly(!!f.sale); setVisible(PER_PAGE);
    requestAnimationFrame(() => shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const dealPct = pct(deal);

  return (
    <>
      {/* 1. HERO */}
      <section className="hero">
        <div className="hero-bg">
          <img src={`/${hero.img}`} alt="Marca Fashion winter collectie" fetchPriority="high" />
        </div>
        <div className="hero-inner">
          <p className="eyebrow rv">Nieuwe collectie · Winter 2026</p>
          <h1 className="rv d1">Luxury never<br /><span className="ital">goes out of fashion.</span></h1>
          <p className="hero-sub rv d2">De grootste merken, scherp geprijsd. Gratis verzending vanaf € 100.</p>
          <div className="hero-cta rv d3">
            <button className="btn btn-gold" onClick={() => goShop({ cat: "Alle" })}>Shop de collectie</button>
            <a href="#brands" className="btn btn-outlight">Ontdek merken</a>
          </div>
          <div className="hero-trust rv d4"><Stars size={15} /> <span>4,8 · Trustpilot</span></div>
        </div>
        <a href="#usp" className="scroll-ind" aria-label="Scroll naar beneden"><IconArrow size={24} style={{ transform: "rotate(90deg)" }} /></a>
      </section>

      {/* 2. USP STRIP */}
      <section className="trust" id="usp">
        <div className="wrap">
          <div className="trust-grid">
            {[
              { ic: <IconTruck size={26} />, t: "Gratis verzending", s: "Vanaf € 100 in NL & BE" },
              { ic: <IconClock size={26} />, t: "Snelle levering", s: "In 2 tot 5 werkdagen" },
              { ic: <IconShield size={26} />, t: "Veilig betalen", s: "iDEAL, Bancontact & meer" },
              { ic: <IconReturn size={26} />, t: "30 dagen retour", s: "Niet goed, geld terug" },
            ].map((x, i) => (
              <div className={`trust-item rv d${i + 1}`} key={x.t}>
                <span className="ti-ic">{x.ic}</span>
                <div><b>{x.t}</b><span>{x.s}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. SHOP PER CATEGORIE */}
      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Categorieën</p>
            <h2>Shop per <span className="ital gold">categorie</span></h2>
          </div>
          <div className="cat-grid">
            {(["Sneakers", "Kleding", "Jassen", "Accessoires"] as const).map((c, i) => (
              <button key={c} className={`cat-card rv d${i + 1}`} onClick={() => goShop({ cat: c })} aria-label={`Shop ${c}`}>
                <img src={`/${CAT_IMG[c]}`} alt={c} loading="lazy" />
                <div className="cat-body">
                  <h3>{c}</h3>
                  <span>{CAT_TAGLINE[c]}</span>
                  <span className="link-arrow">Shop nu <IconArrow size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 4. BESTSELLERS CAROUSEL */}
      <section className="sec-tight" style={{ background: "var(--cream)" }}>
        <div className="wrap">
          <div className="sec-head left rv">
            <div>
              <p className="eyebrow">Bestsellers</p>
              <h2>Waar iedereen <span className="ital gold">mee wegloopt</span></h2>
            </div>
            <button className="link-arrow" onClick={() => goShop({ cat: "Alle" })}>Bekijk alles <IconArrow size={15} /></button>
          </div>
        </div>
        <div className="wrap-wide rv">
          <ProductCarousel products={bestsellers} eager />
        </div>
      </section>

      {/* 5. COLLECTION (filterable) */}
      <section className="sec" id="shop" ref={shopRef} style={{ scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">De collectie</p>
            <h2>Shop op <span className="ital gold">merk & stijl</span></h2>
            <p>Filter op categorie en merk, en vind precies wat je zoekt.</p>
          </div>

          <div className="shop-tabs rv">
            {TABS.map((t) => (
              <button key={t} className={`tab${cat === t && !saleOnly ? " active" : ""}`} onClick={() => selectCat(t)}>{t}</button>
            ))}
            <button className={`tab sale${saleOnly ? " active" : ""}`} onClick={() => { setSaleOnly((s) => !s); setVisible(PER_PAGE); }}>Sale</button>
          </div>

          <div className="chips rv">
            {brandChips.map(({ brand: b, n }) => (
              <button key={b} className={`chip${brand === b ? " active" : ""}`} onClick={() => selectBrand(b)}>
                {b} <span className="ct">({n})</span>
              </button>
            ))}
          </div>

          {(sub || brand || saleOnly) && (
            <div className="active-filters rv">
              {sub && <button className="chip clear" onClick={() => { setSub(null); setVisible(PER_PAGE); }}>{sub} ✕</button>}
              {saleOnly && <button className="chip clear" onClick={() => { setSaleOnly(false); setVisible(PER_PAGE); }}>Sale ✕</button>}
              {brand && <button className="chip clear" onClick={() => { setBrand(null); setVisible(PER_PAGE); }}>{brand} ✕</button>}
            </div>
          )}

          <div className="shop-bar">
            <div className="result-count">
              {filtersActive
                ? <><b>{filtered.length}</b> {filtered.length === 1 ? "product" : "producten"} gevonden</>
                : <>Toont de volledige collectie</>}
            </div>
            <label className="sort">
              Sorteren:
              <select value={sort} onChange={(e) => setSort(e.target.value)}>
                <option value="rec">Aanbevolen</option>
                <option value="asc">Prijs laag-hoog</option>
                <option value="desc">Prijs hoog-laag</option>
                <option value="new">Nieuwste</option>
              </select>
            </label>
          </div>

          {filtered.length === 0 ? (
            <div className="empty">Geen producten gevonden voor deze selectie.</div>
          ) : (
            <div className="grid">
              {filtered.slice(0, visible).map((p, i) => (
                <div className="rv" key={p.id} style={{ transitionDelay: `${Math.min(i % PER_PAGE, 5) * 0.05}s` }}>
                  <ProductCard p={p} />
                </div>
              ))}
            </div>
          )}

          {visible < filtered.length && (
            <div className="show-more">
              <button className="btn btn-out" onClick={() => setVisible((v) => v + PER_PAGE)}>
                Toon meer ({filtered.length - visible})
              </button>
            </div>
          )}
        </div>
      </section>

      {/* 6. SHOP PER MERK */}
      <section className="sec-tight" id="brands" style={{ background: "var(--cream)", scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Topmerken</p>
            <h2>Shop per <span className="ital gold">merk</span></h2>
            <p>De meest exclusieve namen in de mode, allemaal onder één dak.</p>
          </div>
          <div className="brand-grid">
            {brandTiles.map((b, i) => (
              <button key={b.brand} className={`brand-tile rv d${(i % 4) + 1}`} onClick={() => goShop({ cat: "Alle", brand: b.brand })} aria-label={`Shop ${b.brand}`}>
                <span className="bt-thumb"><img src={`/${b.img}`} alt={b.brand} loading="lazy" /></span>
                <b>{b.brand}</b>
                <span className="bt-ct">{b.count} {b.count === 1 ? "item" : "items"}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NIEUW BINNEN CAROUSEL */}
      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head left rv">
            <div>
              <p className="eyebrow">Net binnen</p>
              <h2>Nieuw <span className="ital gold">binnen</span></h2>
            </div>
            <button className="link-arrow" onClick={() => goShop({ cat: "Alle" })}>Bekijk alles <IconArrow size={15} /></button>
          </div>
        </div>
        <div className="wrap-wide rv">
          <ProductCarousel products={newest} />
        </div>
      </section>

      {/* 8. DEAL OF THE WEEK */}
      <section className="sec deal">
        <div className="wrap">
          <div className="deal-grid">
            <div className="deal-img rv">
              {dealPct > 0 && <span className="sale-badge">-{dealPct}%</span>}
              <img src={`/${deal.img}`} alt={deal.name} loading="lazy" />
            </div>
            <div className="deal-info rv d2">
              <p className="eyebrow">Deal van de week</p>
              <div className="deal-brand">{deal.brand}</div>
              <h2>{deal.name}</h2>
              <div className="deal-price">
                <span className="now">{eur(deal.price)}</span>
                {deal.on_sale && <span className="was">{eur(deal.regular)}</span>}
              </div>
              <ul className="deal-list">
                <li><IconCheck size={17} /> 100% authentiek, gecontroleerd door experts</li>
                <li><IconCheck size={17} /> Gratis verzending en 30 dagen retour</li>
                <li><IconCheck size={17} /> Op voorraad, vandaag besteld morgen onderweg</li>
              </ul>
              <div className="field-label light">Kies je maat</div>
              <div className="deal-sizes">
                {sizesFor(deal.g).map((s) => (
                  <button key={s} className={`size-chip${dealSize === s ? " active" : ""}`} onClick={() => setDealSize(s)}>{s}</button>
                ))}
              </div>
              <button className="btn btn-gold" onClick={() => { addToCart(deal.id, dealSize, 1); openCart(); }}>In winkelmand</button>
              <div className="deal-urgency"><span className="pulse" /> Tijdelijke aanbieding · nog 3 dagen geldig</div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. ZO WERKT HET */}
      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Zo werkt het</p>
            <h2>Shoppen bij <span className="ital gold">Marca</span></h2>
          </div>
          <div className="steps">
            {[
              { ic: <IconTag size={26} />, t: "20+ topmerken", s: "De hele collectie van de grootste merken, bij elkaar in één winkel." },
              { ic: <IconBox size={26} />, t: "Scherp geprijsd", s: "Premium fashion, toegankelijk gemaakt, met wekelijks nieuwe drops." },
              { ic: <IconTruck size={26} />, t: "Snel in huis", s: "Gratis verzending vanaf € 100, geleverd in 2 tot 5 werkdagen." },
            ].map((x, i) => (
              <div className={`step rv d${i + 1}`} key={x.t}>
                <span className="step-ic">{x.ic}</span>
                <h3>{x.t}</h3>
                <p>{x.s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. EDITORIAL */}
      <section className="sec" style={{ background: "var(--cream)" }}>
        <div className="wrap">
          <div className="editorial">
            <div className="edi-img rv"><img src={`/${find(26499).img}`} alt="Marca Fashion editorial" loading="lazy" /></div>
            <div className="edi-text rv d2">
              <p className="eyebrow">Over Marca</p>
              <h2>De meest exclusieve kleding.</h2>
              <p>Bij Marca Fashion draait alles om kwaliteit en authenticiteit. We selecteren met zorg de meest iconische stukken van de wereldwijde topmerken, zodat jij je favorieten draagt zonder concessies.</p>
              <p>Van statement sneakers tot tijdloze outerwear, elk item wordt met aandacht gecontroleerd en snel bij je thuisbezorgd.</p>
              <button className="link-arrow" onClick={() => goShop({ cat: "Alle" })}>Ontdek de collectie <IconArrow /></button>
            </div>
          </div>
        </div>
      </section>

      {/* 11. REVIEWS */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Reviews</p>
            <h2>Wat onze <span className="ital gold">klanten</span> zeggen</h2>
          </div>
          <div className="reviews-track">
            {REVIEWS.map((r, i) => (
              <div className="review rv" key={i} style={{ transitionDelay: `${(i % 3) * 0.08}s` }}>
                <Stars size={16} />
                <p>“{r.t}”</p>
                <div className="review-by">
                  <div><b>{r.n}</b> <span>· {r.c}</span></div>
                  <span className="verified"><IconCheck size={13} /> Geverifieerd</span>
                </div>
              </div>
            ))}
          </div>
          <div className="reviews-score rv"><b>4,8/5</b> gemiddeld · Trustpilot</div>
        </div>
      </section>

      {/* 12. NEWSLETTER */}
      <section className="sec-tight news">
        <div className="wrap">
          <div className="news-inner rv">
            <h2>Als eerste bij de drops</h2>
            <p>Schrijf je in en ontvang 10% korting op je eerste bestelling.</p>
            {subscribed ? (
              <div className="news-done">Bedankt! Check je inbox voor je kortingscode.</div>
            ) : (
              <form className="news-form" onSubmit={(e) => { e.preventDefault(); if (news.includes("@")) setSubscribed(true); }}>
                <input type="email" required placeholder="Jouw e-mailadres" value={news} onChange={(e) => setNews(e.target.value)} aria-label="E-mailadres" />
                <button type="submit" className="btn btn-dark">Inschrijven</button>
              </form>
            )}
            <p className="news-privacy">Door je in te schrijven ga je akkoord met ons privacybeleid. Afmelden kan altijd.</p>
          </div>
        </div>
      </section>
    </>
  );
}
