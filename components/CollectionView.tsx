"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { PRODUCTS, BRANDS } from "./data";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";
import { IconArrow } from "./icons";

const PER_PAGE = 12;

export type CollectionBase = {
  cat?: string;
  sale?: boolean;
  newest?: boolean;
  gender?: "heren" | "dames";
};

export default function CollectionView({
  title,
  intro,
  base,
  heroImg,
}: {
  title: string;
  intro?: string;
  base: CollectionBase;
  heroImg?: string;
}) {
  const params = useSearchParams();
  const initialBrand = params.get("merk");
  const initialSub = params.get("sub");

  const [brand, setBrand] = useState<string | null>(initialBrand);
  const [sub, setSub] = useState<string | null>(initialSub);
  const [sort, setSort] = useState("rec");
  const [visible, setVisible] = useState(PER_PAGE);

  // products that belong to this collection (before brand/sub refinement)
  const basePool = useMemo(() => {
    let list = PRODUCTS.slice();
    if (base.cat) list = list.filter((p) => p.g === base.cat);
    if (base.sale) list = list.filter((p) => p.on_sale);
    if (base.gender) list = list.filter((p) => (base.gender === "dames" ? p.dames : p.heren));
    if (base.newest) list = list.slice().sort((a, b) => b.id - a.id).slice(0, 24);
    return list;
  }, [base.cat, base.sale, base.gender, base.newest]);

  const subPool = useMemo(() => (sub ? basePool.filter((p) => p.sub === sub) : basePool), [basePool, sub]);

  const brandChips = useMemo(() => {
    const counts: Record<string, number> = {};
    subPool.forEach((p) => { counts[p.brand] = (counts[p.brand] || 0) + 1; });
    return BRANDS.filter((b) => counts[b]).map((b) => ({ brand: b, n: counts[b] }));
  }, [subPool]);

  const subChips = useMemo(() => {
    const counts: Record<string, number> = {};
    basePool.forEach((p) => { counts[p.sub] = (counts[p.sub] || 0) + 1; });
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).map(([label, n]) => ({ label, n }));
  }, [basePool]);

  const filtered = useMemo(() => {
    let list = brand ? subPool.filter((p) => p.brand === brand) : subPool.slice();
    if (sort === "asc") list.sort((a, b) => a.price - b.price);
    else if (sort === "desc") list.sort((a, b) => b.price - a.price);
    else if (sort === "new") list.sort((a, b) => b.id - a.id);
    return list;
  }, [subPool, brand, sort]);

  function selSub(s: string | null) { setSub(s); setBrand(null); setVisible(PER_PAGE); }
  function selBrand(b: string) { setBrand((p) => (p === b ? null : b)); setVisible(PER_PAGE); }

  return (
    <div className="coll">
      {/* collection hero */}
      <header className="coll-hero">
        {heroImg && <img className="coll-hero-img" src={heroImg} alt="" />}
        <div className="coll-hero-veil" />
        <div className="wrap coll-hero-inner">
          <nav className="crumbs" aria-label="Kruimelpad">
            <Link href="/">Home</Link><span>/</span><span>{title}</span>
          </nav>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
          <span className="coll-count"><b>{filtered.length}</b> {filtered.length === 1 ? "product" : "producten"}</span>
        </div>
      </header>

      <div className="wrap coll-body">
        {/* subcategory chips */}
        {!base.newest && subChips.length > 1 && (
          <div className="chips coll-subs">
            <button className={`chip${!sub ? " active" : ""}`} onClick={() => selSub(null)}>Alles <span className="ct">{basePool.length}</span></button>
            {subChips.map(({ label, n }) => (
              <button key={label} className={`chip${sub === label ? " active" : ""}`} onClick={() => selSub(label)}>{label} <span className="ct">{n}</span></button>
            ))}
          </div>
        )}

        {/* brand chips */}
        {brandChips.length > 1 && (
          <div className="chips coll-brands">
            <span className="chips-label">Shop op merk</span>
            {brandChips.map(({ brand: b, n }) => (
              <button key={b} className={`chip${brand === b ? " active" : ""}`} onClick={() => selBrand(b)}>{b} <span className="ct">{n}</span></button>
            ))}
          </div>
        )}

        {/* bar */}
        <div className="shop-bar coll-bar">
          <div className="result-count">
            {(brand || sub) ? <><b>{filtered.length}</b> {filtered.length === 1 ? "product" : "producten"} gevonden</> : <>Toont de volledige collectie</>}
            {(brand || sub) && <button className="chip clear coll-clear" onClick={() => { setBrand(null); setSub(null); setVisible(PER_PAGE); }}>Wis filters ✕</button>}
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
              <Reveal key={p.id} i={i % PER_PAGE} amount={0.12}>
                <ProductCard p={p} />
              </Reveal>
            ))}
          </div>
        )}

        {visible < filtered.length && (
          <div className="show-more">
            <button className="btn btn-out" onClick={() => setVisible((v) => v + PER_PAGE)}>
              Toon meer ({filtered.length - visible}) <IconArrow size={15} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
