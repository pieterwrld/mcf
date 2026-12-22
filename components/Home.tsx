"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { PRODUCTS, BRANDS, CAT_IMG, type Product } from "./data";
import { eur, pct, sizesFor, CAT_TAGLINE } from "./lib";
import ProductCard from "./ProductCard";
import {
  IconTruck, IconClock, IconShield, IconReturn, IconStar, IconArrow,
  IconCheck, IconWhatsApp, IconChevronDown,
} from "./icons";

const TABS = ["Alle", "Sneakers", "Kleding", "Jassen", "Accessoires"];
const PER_PAGE = 8;

const find = (id: number) => PRODUCTS.find((p) => p.id === id)!;

const REVIEWS = [
  { t: "Snelle levering en de kwaliteit is echt top. Mijn Dior sneakers zitten perfect.", n: "Sanne V.", c: "Amsterdam" },
  { t: "Eindelijk een webshop die premium merken betaalbaar maakt. Zeker een aanrader.", n: "Youssef E.", c: "Rotterdam" },
  { t: "Keurig verpakt en precies zoals op de foto. Ik kom hier zeker terug.", n: "Lisa D.", c: "Utrecht" },
  { t: "Top klantenservice, ze dachten echt met me mee over de maat. Dikke tevreden.", n: "Mitchell K.", c: "Den Haag" },
  { t: "De Moncler jas is prachtig. Voelt echt luxe en de pasvorm klopt helemaal.", n: "Fenna B.", c: "Eindhoven" },
  { t: "Binnen 2 dagen in huis en gratis verzonden. Service zoals het hoort.", n: "Deniz A.", c: "Groningen" },
];

function Stars({ n = 5, size = 15 }: { n?: number; size?: number }) {
  return (
    <span className="stars" aria-label={`${n} van 5 sterren`}>
      {Array.from({ length: n }).map((_, i) => <IconStar key={i} size={size} />)}
    </span>
  );
}

export default function Home() {
  const [cat, setCat] = useState("Alle");
  const [brand, setBrand] = useState<string | null>(null);
  const [sort, setSort] = useState("rec");
  const [visible, setVisible] = useState(PER_PAGE);
  const shopRef = useRef<HTMLDivElement>(null);

  // deal of the week + hero products
  const hero = find(26869); // Moncler Grimpeurs jacket
  const deal = find(35233); // Hermès Bouncing Sneakers (clean image, 25% off)
  const [dealSize, setDealSize] = useState("42");
  const [news, setNews] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const catProducts = useMemo(
    () => (cat === "Alle" ? PRODUCTS : PRODUCTS.filter((p) => p.g === cat)),
    [cat]
  );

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

  const filtersActive = cat !== "Alle" || brand !== null;

  function selectCat(c: string) { setCat(c); setBrand(null); setVisible(PER_PAGE); }
  function selectBrand(b: string) { setBrand((prev) => (prev === b ? null : b)); setVisible(PER_PAGE); }
  function goShop(c: string, b: string | null) {
    setCat(c); setBrand(b); setVisible(PER_PAGE);
    requestAnimationFrame(() => shopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  }

  const topBrands = useMemo(() => {
    const counts: Record<string, number> = {};
    PRODUCTS.forEach((p) => { counts[p.brand] = (counts[p.brand] || 0) + 1; });
    return BRANDS.filter((b) => b !== "Overig").slice(0, 10).map((b) => ({ brand: b, n: counts[b] }));
  }, []);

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
          <h1 className="rv d1">
            Luxury never<br />
            <span className="ital">goes out of fashion.</span>
          </h1>
          <p className="hero-sub rv d2">
            Ontdek de nieuwste premium collectie met gratis verzending.
          </p>
          <div className="hero-cta rv d3">
            <a href="#shop" className="btn btn-gold">Shop de collectie</a>
            <a href="#brands" className="btn btn-outlight">Ontdek merken</a>
          </div>
          <div className="hero-trust rv d4">
            <Stars size={15} /> <span>4,8 · Trustpilot</span>
          </div>
        </div>
        <a href="#trust" className="scroll-ind" aria-label="Scroll naar beneden">
          <IconChevronDown size={26} />
        </a>
      </section>

      {/* 2. TRUST STRIP */}
      <section className="trust" id="trust">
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

      {/* 3. BESTSELLERS SHOP */}
      <section className="sec" id="shop" ref={shopRef} style={{ scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Onze favorieten</p>
            <h2>Bekijk de <span className="ital gold">bestsellers</span></h2>
            <p>De meest gewilde stukken uit onze collectie, geselecteerd op populariteit.</p>
          </div>

          <div className="shop-tabs rv">
            {TABS.map((t) => (
              <button key={t} className={`tab${cat === t ? " active" : ""}`} onClick={() => selectCat(t)}>
                {t}
              </button>
            ))}
          </div>

          <div className="chips rv">
            {brandChips.map(({ brand: b, n }) => (
              <button key={b} className={`chip${brand === b ? " active" : ""}`} onClick={() => selectBrand(b)}>
                {b} <span className="ct">({n})</span>
              </button>
            ))}
            {brand && (
              <button className="chip clear" onClick={() => { setBrand(null); setVisible(PER_PAGE); }}>
                Wis merk ✕
              </button>
            )}
          </div>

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

      {/* 4. SHOP PER CATEGORIE */}
      <section className="sec-tight" style={{ background: "var(--paper)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Categorieën</p>
            <h2>Shop per <span className="ital gold">stijl</span></h2>
          </div>
          <div className="cat-grid">
            {(["Sneakers", "Kleding", "Jassen", "Accessoires"] as const).map((c, i) => (
              <button
                key={c}
                className={`cat-card rv d${i + 1}`}
                onClick={() => goShop(c, null)}
                aria-label={`Shop ${c}`}
              >
                <img src={`/${CAT_IMG[c]}`} alt={c} loading="lazy" />
                <div className="cat-body">
                  <h3>{c}</h3>
                  <span>{CAT_TAGLINE[c]}</span>
                  <span className="link-arrow">Bekijk <IconArrow size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. EDITORIAL */}
      <section className="sec" style={{ background: "var(--cream)" }}>
        <div className="wrap">
          <div className="editorial">
            <div className="edi-img rv">
              <img src={`/${find(26499).img}`} alt="Marca Fashion editorial" loading="lazy" />
            </div>
            <div className="edi-text rv d2">
              <p className="eyebrow">Over Marca</p>
              <h2>De meest exclusieve kleding.</h2>
              <p>Bij Marca Fashion draait alles om kwaliteit en authenticiteit. We selecteren met zorg de meest iconische stukken van de wereldwijde topmerken, zodat jij je favorieten draagt zonder concessies.</p>
              <p>Van statement sneakers tot tijdloze outerwear, elk item wordt met aandacht gecontroleerd en snel bij je thuisbezorgd. Premium fashion, toegankelijk gemaakt.</p>
              <a href="#shop" className="link-arrow">Ontdek de collectie <IconArrow /></a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. DEAL OF THE WEEK */}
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
              <div className="field-label" style={{ color: "#fff" }}>Kies je maat</div>
              <div className="deal-sizes">
                {sizesFor(deal.g).map((s) => (
                  <button key={s} className={`size-chip${dealSize === s ? " active" : ""}`} onClick={() => setDealSize(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <Link href={`/product/${deal.id}`} className="btn btn-gold">Bestel nu</Link>
              <div className="deal-urgency"><span className="pulse" /> Tijdelijke aanbieding · nog 3 dagen geldig</div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. BRAND GRID */}
      <section className="sec" id="brands" style={{ scrollMarginTop: "var(--topH)" }}>
        <div className="wrap">
          <div className="sec-head rv">
            <p className="eyebrow">Topmerken</p>
            <h2>Shop per <span className="ital gold">merk</span></h2>
            <p>De meest exclusieve namen in de mode, allemaal onder één dak.</p>
          </div>
          <div className="brand-grid">
            {topBrands.map(({ brand: b, n }, i) => (
              <button
                key={b}
                className={`brand-tile rv d${(i % 5) + 1}`}
                onClick={() => goShop("Alle", b)}
                aria-label={`Shop ${b}`}
              >
                <b>{b}</b>
                <span>{n} {n === 1 ? "item" : "items"}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 8. REVIEWS */}
      <section className="sec" style={{ background: "var(--cream)" }}>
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
          <div className="reviews-score rv">
            <b>4,8/5</b> gemiddeld · Trustpilot
          </div>
        </div>
      </section>

      {/* 9. WHATSAPP COMMUNITY */}
      <section className="sec wa">
        <div className="wrap">
          <div className="wa-inner rv">
            <span className="wa-ic"><IconWhatsApp size={30} /></span>
            <h2>Word lid van onze community</h2>
            <p>Ontvang exclusieve deals en krijg als eerste toegang tot nieuwe drops, rechtstreeks via WhatsApp.</p>
            <a href="#" className="btn btn-wa"><IconWhatsApp size={18} /> Join via WhatsApp</a>
            <div className="wa-stats">1.000+ leden gingen je voor</div>
          </div>
        </div>
      </section>

      {/* 10. NEWSLETTER */}
      <section className="sec-tight news">
        <div className="wrap">
          <div className="news-inner rv">
            <h2>Schrijf je in voor de nieuwsbrief</h2>
            <p>Ontvang 10% korting op je eerste bestelling.</p>
            {subscribed ? (
              <div className="news-done">Bedankt! Check je inbox voor je kortingscode.</div>
            ) : (
              <form
                className="news-form"
                onSubmit={(e) => { e.preventDefault(); if (news.includes("@")) setSubscribed(true); }}
              >
                <input
                  type="email" required placeholder="Jouw e-mailadres"
                  value={news} onChange={(e) => setNews(e.target.value)}
                  aria-label="E-mailadres"
                />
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
