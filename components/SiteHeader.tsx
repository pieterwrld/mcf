"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { cartCount, subscribe, openCart } from "./store";
import { buildNav, brandThumbs } from "./lib";
import { IconSearch, IconCart, IconMenu, IconClose, IconTruck, IconReturn, IconChevronDown } from "./icons";

const CAT_SLUG: Record<string, string> = { Sneakers: "sneakers", Kleding: "kleding", Jassen: "jassen", Accessoires: "accessoires" };

const TOPNAV = [
  { label: "Nieuw", href: "/collectie/nieuwe-collectie" },
  { label: "Sneakers", href: "/collectie/sneakers" },
  { label: "Kleding", href: "/collectie/kleding" },
  { label: "Jassen", href: "/collectie/jassen" },
  { label: "Accessoires", href: "/collectie/accessoires" },
  { label: "Sale", href: "/collectie/sale" },
];

const ANN = ["Gratis verzending vanaf € 100", "Levering in 2 tot 5 werkdagen", "14 dagen bedenktijd"];

export default function SiteHeader() {
  const [drawer, setDrawer] = useState(false);
  const [cart, setCart] = useState(0);
  const [gender, setGender] = useState<"heren" | "dames">("heren");
  const [open, setOpen] = useState<string | null>("Sneakers");

  const nav = useMemo(() => buildNav(gender), [gender]);
  const brands = useMemo(() => brandThumbs(14), []);

  useEffect(() => {
    const sync = () => setCart(cartCount());
    sync();
    return subscribe(sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const close = () => setDrawer(false);

  return (
    <>
      <div className="topbar solid">
        <div className="announce">
          <div className="marquee" aria-hidden="true">
            {[0, 1].map((k) => (
              <div key={k} style={{ display: "flex" }}>
                {ANN.map((m, i) => (
                  <span key={i}><span>{m}</span><span className="dot">✦</span></span>
                ))}
              </div>
            ))}
          </div>
        </div>

        <header className="header">
          <div className="wrap">
            <div className="header-left">
              <button className="ic burger" aria-label="Menu openen" onClick={() => setDrawer(true)}>
                <IconMenu />
              </button>
              <nav className="nav desktop" aria-label="Hoofdmenu">
                {TOPNAV.map((n) => (
                  <Link key={n.label} className="nav-link" href={n.href}>{n.label}</Link>
                ))}
              </nav>
            </div>

            <Link href="/" className="brandmark" aria-label="Marca Fashion home">
              <img className="logo logo-dark" src="/brand/logo.png" alt="Marca Fashion" width={226} height={36} />
            </Link>

            <div className="head-actions">
              <button className="ic search-ic" aria-label="Zoeken"><IconSearch /></button>
              <button className="ic" aria-label="Winkelmand" onClick={openCart}>
                <IconCart />
                {cart > 0 && <span className="cart-badge">{cart}</span>}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* MENU DRAWER */}
      <div className={`drawer-overlay${drawer ? " open" : ""}`} onClick={close} />
      <aside className={`drawer${drawer ? " open" : ""}`} aria-hidden={!drawer}>
        <div className="drawer-top">
          <img className="drawer-logo" src="/brand/logo.png" alt="Marca Fashion" width={176} height={28} />
          <button className="ic" aria-label="Menu sluiten" onClick={close}><IconClose /></button>
        </div>

        <div className="gender-switch">
          <button className={gender === "heren" ? "on" : ""} onClick={() => setGender("heren")}>Heren</button>
          <button className={gender === "dames" ? "on" : ""} onClick={() => setGender("dames")}>Dames</button>
        </div>

        <nav className="drawer-nav" aria-label="Menu">
          <Link className="dn-flat" href="/collectie/nieuwe-collectie" onClick={close}>Nieuw binnen</Link>

          {nav.map((g) => (
            <div key={g.cat} className={`dn-group${open === g.cat ? " open" : ""}`}>
              <button className="dn-head" onClick={() => setOpen(open === g.cat ? null : g.cat)}>
                {g.label}
                <IconChevronDown size={18} className="dn-caret" />
              </button>
              <div className="dn-body">
                <div className="dn-subs">
                  <Link className="dn-sub all" href={`/collectie/${CAT_SLUG[g.cat]}`} onClick={close}>
                    <span className="dn-sub-label">Alle {g.label.toLowerCase()}<span className="dn-ct">{g.count}</span></span>
                  </Link>
                  {g.subs.map((s) => (
                    <Link key={s.label} className="dn-sub" href={`/collectie/${CAT_SLUG[g.cat]}?sub=${encodeURIComponent(s.label)}`} onClick={close}>
                      <span className="dn-thumb"><img src={`/${s.img}`} alt={s.label} loading="lazy" /></span>
                      <span className="dn-sub-label">{s.label}<span className="dn-ct">{s.count}</span></span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}

          <div className={`dn-group${open === "Merken" ? " open" : ""}`}>
            <button className="dn-head" onClick={() => setOpen(open === "Merken" ? null : "Merken")}>
              Merken
              <IconChevronDown size={18} className="dn-caret" />
            </button>
            <div className="dn-body">
              <div className="dn-subs">
                {brands.map((b) => (
                  <Link key={b.brand} className="dn-sub" href={`/collectie/alle?merk=${encodeURIComponent(b.brand)}`} onClick={close}>
                    <span className="dn-thumb"><img src={`/${b.img}`} alt={b.brand} loading="lazy" /></span>
                    <span className="dn-sub-label">{b.brand}<span className="dn-ct">{b.count}</span></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <Link className="dn-flat sale" href="/collectie/sale" onClick={close}>Sale</Link>
        </nav>

        <div className="drawer-usps">
          <div className="du"><IconTruck size={20} /><span>Gratis verzending vanaf € 100</span></div>
          <div className="du"><IconReturn size={20} /><span>14 dagen bedenktijd, gratis retour</span></div>
        </div>
      </aside>
    </>
  );
}
