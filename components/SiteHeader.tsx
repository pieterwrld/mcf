"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { cartCount, subscribe, openCart } from "./store";
import { requestShopFilter, type ShopFilter } from "./shop";
import { buildNav, brandThumbs } from "./lib";
import { IconSearch, IconCart, IconMenu, IconClose, IconTruck, IconReturn, IconChevronDown } from "./icons";

const TOPNAV = [
  { label: "Nieuw", f: { cat: "Alle", sub: null, brand: null } as ShopFilter },
  { label: "Sneakers", f: { cat: "Sneakers" } as ShopFilter },
  { label: "Kleding", f: { cat: "Kleding" } as ShopFilter },
  { label: "Jassen", f: { cat: "Jassen" } as ShopFilter },
  { label: "Accessoires", f: { cat: "Accessoires" } as ShopFilter },
  { label: "Sale", f: { cat: "Alle", sale: true } as ShopFilter },
];

const ANN = ["Gratis verzending vanaf € 100", "Levering in 2 tot 5 werkdagen", "30 dagen bedenktijd"];

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [cart, setCart] = useState(0);
  const [gender, setGender] = useState<"heren" | "dames">("heren");
  const [open, setOpen] = useState<string | null>("Sneakers");

  const nav = useMemo(() => buildNav(gender), [gender]);
  const brands = useMemo(() => brandThumbs(14), []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => { setScrolled(window.scrollY > 40); raf = 0; });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sync = () => setCart(cartCount());
    sync();
    return subscribe(sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const ghost = isHome && !scrolled;

  function go(f: ShopFilter) {
    requestShopFilter(f);
    setDrawer(false);
    router.push("/#shop");
  }

  return (
    <>
      <div className={`topbar ${ghost ? "ghost" : "solid"}`}>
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
                  <button key={n.label} className="nav-link" onClick={() => go(n.f)}>{n.label}</button>
                ))}
              </nav>
            </div>

            <Link href="/" className="brandmark" aria-label="Marca Fashion home">
              <img className="logo logo-dark" src="/brand/logo.png" alt="Marca Fashion" width={170} height={27} />
              <img className="logo logo-light" src="/brand/logo-light.png" alt="Marca Fashion" width={170} height={27} />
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
      <div className={`drawer-overlay${drawer ? " open" : ""}`} onClick={() => setDrawer(false)} />
      <aside className={`drawer${drawer ? " open" : ""}`} aria-hidden={!drawer}>
        <div className="drawer-top">
          <img className="drawer-logo" src="/brand/logo.png" alt="Marca Fashion" width={150} height={24} />
          <button className="ic" aria-label="Menu sluiten" onClick={() => setDrawer(false)}><IconClose /></button>
        </div>

        <div className="gender-switch">
          <button className={gender === "heren" ? "on" : ""} onClick={() => setGender("heren")}>Heren</button>
          <button className={gender === "dames" ? "on" : ""} onClick={() => setGender("dames")}>Dames</button>
        </div>

        <nav className="drawer-nav" aria-label="Menu">
          <button className="dn-flat" onClick={() => go({ cat: "Alle", sub: null, brand: null })}>Nieuw binnen</button>

          {nav.map((g) => (
            <div key={g.cat} className={`dn-group${open === g.cat ? " open" : ""}`}>
              <button className="dn-head" onClick={() => setOpen(open === g.cat ? null : g.cat)}>
                {g.label}
                <IconChevronDown size={18} className="dn-caret" />
              </button>
              <div className="dn-body">
                <div className="dn-subs">
                  <button className="dn-sub all" onClick={() => go({ cat: g.cat, sub: null, brand: null })}>
                    <span className="dn-sub-label">Alle {g.label.toLowerCase()}<span className="dn-ct">{g.count}</span></span>
                  </button>
                  {g.subs.map((s) => (
                    <button key={s.label} className="dn-sub" onClick={() => go({ cat: g.cat, sub: s.label, brand: null })}>
                      <span className="dn-thumb"><img src={`/${s.img}`} alt={s.label} loading="lazy" /></span>
                      <span className="dn-sub-label">{s.label}<span className="dn-ct">{s.count}</span></span>
                    </button>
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
                  <button key={b.brand} className="dn-sub" onClick={() => go({ cat: "Alle", brand: b.brand, sub: null })}>
                    <span className="dn-thumb"><img src={`/${b.img}`} alt={b.brand} loading="lazy" /></span>
                    <span className="dn-sub-label">{b.brand}<span className="dn-ct">{b.count}</span></span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button className="dn-flat sale" onClick={() => go({ cat: "Alle", sale: true })}>Sale</button>
        </nav>

        <div className="drawer-usps">
          <div className="du"><IconTruck size={20} /><span>Gratis verzending vanaf € 100</span></div>
          <div className="du"><IconReturn size={20} /><span>30 dagen bedenktijd, gratis retour</span></div>
        </div>
      </aside>
    </>
  );
}
