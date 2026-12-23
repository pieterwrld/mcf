"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, BEST_IDS, BRANDS } from "./data";
import { brandThumbs } from "./lib";
import ProductCard from "./ProductCard";
import ProductCarousel from "./ProductCarousel";
import Carousel from "./Carousel";
import { consumePendingFilter, onShopFilter, requestShopFilter, type ShopFilter } from "./shop";
import {
  IconTruck, IconClock, IconShield, IconReturn, IconStar, IconArrow, IconCheck,
} from "./icons";

const TABS = ["Alle", "Sneakers", "Kleding", "Jassen", "Accessoires"];
const PER_PAGE = 8;
const find = (id: number) => PRODUCTS.find((p) => p.id === id)!;

type Slide = {
  img: string; eager?: boolean; eyebrow: string; a: string; em: string; sub: string;
  btns: { label: string; f: ShopFilter }[];
};
const SLIDES: Slide[] = [
  {
    img: "/hero/slide1.webp", eager: true, eyebrow: "Nieuwe collectie · Winter 2026",
    a: "Luxury never goes", em: "out of fashion", sub: "Ontdek de nieuwste premium collectie, met gratis verzending vanaf € 100.",
    btns: [{ label: "Shop truien", f: { cat: "Kleding", sub: "Truien & Hoodies" } }, { label: "Shop jassen", f: { cat: "Jassen" } }],
  },
  {
    img: "/hero/slide2.webp", eyebrow: "Sneakers & iconen",
    a: "Ontdek de beste", em: "sneakers", sub: "De nieuwste drops uit de topcollecties, direct uit voorraad leverbaar.",
    btns: [{ label: "Shop sneakers", f: { cat: "Sneakers" } }, { label: "Shop slippers", f: { cat: "Sneakers", sub: "Slippers" } }],
  },
  {
    img: "/hero/slide3.webp", eyebrow: "Topmerken",
    a: "Bekijk de", em: "bestsellers", sub: "Waar iedereen mee wegloopt, van Dior tot Louis Vuitton.",
    btns: [{ label: "Shop bestsellers", f: { cat: "Alle" } }, { label: "Bekijk alles", f: { cat: "Alle" } }],
  },
];

const CATS6 = [
  { label: "Sneakers", img: "/cats/sneakers.webp", tag: "Streetwear meets luxury", f: { cat: "Sneakers" } as ShopFilter },
  { label: "T-Shirts", img: "/cats/tshirts.webp", tag: "Premium essentials", f: { cat: "Kleding", sub: "T-Shirts" } as ShopFilter },
  { label: "Polo's", img: "/cats/polos.webp", tag: "Tijdloos geklede stijl", f: { cat: "Kleding", sub: "Polo's" } as ShopFilter },
  { label: "Accessoires", img: "/cats/accessoires.webp", tag: "De finishing touch", f: { cat: "Accessoires" } as ShopFilter },
  { label: "Horloges", img: "/cats/horloges.webp", tag: "Statement op je pols", f: { cat: "Accessoires" } as ShopFilter },
  { label: "Dames", img: "/cats/dames.webp", tag: "Exclusief voor haar", f: { cat: "Alle", gender: "dames" } as ShopFilter },
];

const REVIEWS = [
  { t: "Snelle levering en de kwaliteit is echt top. Mijn Dior sneakers zitten perfect.", n: "Sanne V.", c: "Amsterdam" },
  { t: "Eindelijk een webshop die premium merken betaalbaar maakt. Zeker een aanrader.", n: "Youssef E.", c: "Rotterdam" },
  { t: "Keurig verpakt en precies zoals op de foto. Ik kom hier zeker terug.", n: "Lisa D.", c: "Utrecht" },
  { t: "Top klantenservice, ze dachten echt met me mee over de maat. Dik tevreden.", n: "Mitchell K.", c: "Den Haag" },
  { t: "De Moncler jas is prachtig. Voelt echt luxe en de pasvorm klopt helemaal.", n: "Fenna B.", c: "Eindhoven" },
  { t: "Binnen 2 dagen in huis en gratis verzonden. Service zoals het hoort.", n: "Deniz A.", c: "Groningen" },
];

function Stars({ size = 15, green = false }: { size?: number; green?: boolean }) {
  return <span className={`stars${green ? " green" : ""}`}>{Array.from({ length: 5 }).map((_, i) => <IconStar key={i} size={size} />)}</span>;
}

export default function Home() {
  const [cat, setCat] = useState("Alle");
  const [brand, setBrand] = useState<string | null>(null);
  const [sub, setSub] = useState<string | null>(null);
  const [gender, setGender] = useState<"heren" | "dames" | null>(null);
  const [saleOnly, setSaleOnly] = useState(false);
  const [sort, setSort] = useState("rec");
  const [visible, setVisible] = useState(PER_PAGE);
  const shopRef = useRef<HTMLDivElement>(null);

  const [slide, setSlide] = useState(0);
  const [news, setNews] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const bestsellers = useMemo(() => BEST_IDS.map(find), []);
  const brandTiles = useMemo(() => brandThumbs(16), []);

  // hero auto-advance
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setSlide((s) => (s + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  // apply filters from nav / tiles
  useEffect(() => {
    const apply = (f: ShopFilter | null) => {
      if (!f) return;
      if (f.cat !== undefined) setCat(f.cat || "Alle");
      setSub(f.sub ?? null);
      setBrand(f.brand ?? null);
      setGender(f.gender ?? null);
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
    if (gender) list = list.filter((p) => (gender === "dames" ? p.dames : p.heren));
    if (saleOnly) list = list.filter((p) => p.on_sale);
    return list;
  }, [cat, sub, gender, saleOnly]);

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

  const filtersActive = cat !== "Alle" || brand !== null || sub !== null || saleOnly || gender !== null;

  function selectCat(c: string) { setCat(c); setBrand(null); setSub(null); setGender(null); setSaleOnly(false); setVisible(PER_PAGE); }
  function selectBrand(b: string) { setBrand((p) => (p === b ? null : b)); setVisible(PER_PAGE); }
  function goShop(f: ShopFilter) {
    requestShopFilter(f);
    requestAnimationFrame(() => shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  return (
    <>
      {/* 1. HERO CAROUSEL */}
      <section className="hero">
        <div className="hero-slides">
          {SLIDES.map((s, i) => (
            <div className={`hslide${i === slide ? " on" : ""}`} key={i} aria-hidden={i !== slide}>
              <img src={s.img} alt="" fetchPriority={s.eager ? "high" : "auto"} loading={s.eager ? "eager" : "lazy"} />
            </div>
          ))}
          <div className="hero-veil" />
        </div>

        <div className="wrap hero-inner">
          <div className="hero-text" key={slide}>
            <div className="hero-rev"><Stars size={15} green /> <span><b>1.000+</b> tevreden klanten</span></div>
            <p className="eyebrow">{SLIDES[slide].eyebrow}</p>
            <h1>{SLIDES[slide].a} <span className="ital gold-l">{SLIDES[slide].em}</span></h1>
            <p className="hero-sub">{SLIDES[slide].sub}</p>
            <div className="hero-cta">
              <button className="btn btn-gold" onClick={() => goShop(SLIDES[slide].btns[0].f)}>{SLIDES[slide].btns[0].label}</button>
              <button className="btn btn-outlight" onClick={() => goShop(SLIDES[slide].btns[1].f)}>{SLIDES[slide].btns[1].label}</button>
            </div>
          </div>

          <div className="hero-usps">
            <div className="husp"><span className="husp-ic"><IconShield size={18} /></span> Veilig betalen met iDEAL</div>
            <div className="husp"><span className="husp-ic"><IconClock size={18} /></span> Voor 17:00 besteld, morgen in huis</div>
          </div>
        </div>

        <div className="hero-dots">
          {SLIDES.map((_, i) => (
            <button key={i} className={`hdot${i === slide ? " on" : ""}`} aria-label={`Slide ${i + 1}`} onClick={() => setSlide(i)} />
          ))}
        </div>
      </section>

      {/* 2. TRUST STRIP */}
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

      {/* 3. SHOP OP MERK & STIJL (filterable) */}
      <section className="sec" id="shop" ref={shopRef} style={{ scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Onze webshop</p>
            <h2>Shop de <span className="ital gold">collectie</span></h2>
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
                {b} <span className="ct">{n}</span>
              </button>
            ))}
          </div>

          {(sub || brand || saleOnly || gender) && (
            <div className="active-filters rv">
              {gender && <button className="chip clear" onClick={() => { setGender(null); setVisible(PER_PAGE); }}>{gender === "dames" ? "Dames" : "Heren"} ✕</button>}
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

      {/* 4. SHOP PER CATEGORIE (6 tiles, WP photos) */}
      <section className="sec-tight" style={{ background: "var(--cream)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Categorieën</p>
            <h2>Shop per <span className="ital gold">categorie</span></h2>
          </div>
          <div className="cat6">
            {CATS6.map((c, i) => (
              <button key={c.label} className={`cat-card rv d${(i % 3) + 1}`} onClick={() => goShop(c.f)} aria-label={`Shop ${c.label}`}>
                <img src={c.img} alt={c.label} loading="lazy" />
                <div className="cat-body">
                  <h3>{c.label}</h3>
                  <span>{c.tag}</span>
                  <span className="link-arrow">Shop nu <IconArrow size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REVIEWS (carousel) */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Reviews</p>
            <h2>Wat onze <span className="ital gold">klanten</span> zeggen</h2>
            <p><Stars size={16} green /> <b style={{ color: "var(--ink)" }}>4,8</b> gemiddeld · 1.000+ tevreden klanten</p>
          </div>
          <div className="rv">
            <Carousel dots arrowsOnMobile>
              {REVIEWS.map((r, i) => (
                <div className="review" key={i}>
                  <Stars size={16} green />
                  <p>“{r.t}”</p>
                  <div className="review-by">
                    <div><b>{r.n}</b> <span>· {r.c}</span></div>
                    <span className="verified"><IconCheck size={13} /> Geverifieerd</span>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      {/* 6. SHOP PER MERK (carousel) */}
      <section className="sec-tight" id="brands" style={{ background: "var(--cream)", scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head left rv">
            <div>
              <p className="eyebrow">Topmerken</p>
              <h2>Shop per <span className="ital gold">merk</span></h2>
            </div>
            <button className="link-arrow" onClick={() => goShop({ cat: "Alle" })}>Bekijk alles <IconArrow size={15} /></button>
          </div>
        </div>
        <div className="wrap-wide rv">
          <Carousel gap={14}>
            {brandTiles.map((b) => (
              <button key={b.brand} className="brand-tile car-brand" onClick={() => goShop({ cat: "Alle", brand: b.brand })} aria-label={`Shop ${b.brand}`}>
                <span className="bt-thumb"><img src={`/${b.img}`} alt={b.brand} loading="lazy" /></span>
                <b>{b.brand}</b>
                <span className="bt-ct">{b.count} {b.count === 1 ? "item" : "items"}</span>
              </button>
            ))}
          </Carousel>
        </div>
      </section>

      {/* 7. BESTSELLERS CAROUSEL */}
      <section className="sec-tight">
        <div className="wrap">
          <div className="sec-head left rv">
            <div>
              <p className="eyebrow">Net binnen</p>
              <h2>Bekijk de <span className="ital gold">bestsellers</span></h2>
            </div>
            <button className="link-arrow" onClick={() => goShop({ cat: "Alle" })}>Bekijk alles <IconArrow size={15} /></button>
          </div>
        </div>
        <div className="wrap-wide rv">
          <ProductCarousel products={bestsellers} />
        </div>
      </section>

      {/* 8. EDITORIAL */}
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

      {/* 9. NEWSLETTER */}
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
