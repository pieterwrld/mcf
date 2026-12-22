"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cartCount, wishCount, subscribe } from "./store";
import {
  IconSearch, IconHeart, IconCart, IconMenu, IconClose,
} from "./icons";

const NAV = [
  { label: "Nieuw", href: "#shop" },
  { label: "Sneakers", href: "#shop" },
  { label: "Kleding", href: "#shop" },
  { label: "Jassen", href: "#shop" },
  { label: "Accessoires", href: "#shop" },
  { label: "Sale", href: "#shop" },
];

const ANN = ["Gratis verzending vanaf € 100", "Levering in 2 tot 5 werkdagen", "30 dagen bedenktijd"];

function Wordmark() {
  return (
    <Link href="/" className="brandmark" aria-label="Marca Fashion home">
      <span className="word">MARCA <b>FASHION</b></span>
      <small>Luxury Fashion</small>
    </Link>
  );
}

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [cart, setCart] = useState(0);
  const [wish, setWish] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 40);
        raf = 0;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sync = () => { setCart(cartCount()); setWish(wishCount()); };
    sync();
    return subscribe(sync);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [drawer]);

  const ghost = isHome && !scrolled;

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
            <nav className="nav desktop" aria-label="Hoofdmenu">
              <button className="burger ic" aria-label="Menu openen" onClick={() => setDrawer(true)}>
                <IconMenu />
              </button>
              {NAV.map((n) => (
                <a key={n.label} href={n.href} className="nav-link">{n.label}</a>
              ))}
            </nav>
            <button className="burger ic" aria-label="Menu openen" onClick={() => setDrawer(true)}>
              <IconMenu />
            </button>

            <Wordmark />

            <div className="head-actions">
              <button className="ic search-ic" aria-label="Zoeken"><IconSearch /></button>
              <Link href="#" className="ic" aria-label="Verlanglijst">
                <IconHeart size={19} />
                {wish > 0 && <span className="cart-badge">{wish}</span>}
              </Link>
              <Link href="#" className="ic" aria-label="Winkelmand">
                <IconCart />
                {cart > 0 && <span className="cart-badge">{cart}</span>}
              </Link>
            </div>
          </div>
        </header>
      </div>

      {/* mobile drawer */}
      <div className={`drawer-overlay${drawer ? " open" : ""}`} onClick={() => setDrawer(false)} />
      <aside className={`drawer${drawer ? " open" : ""}`} aria-hidden={!drawer}>
        <div className="drawer-top">
          <Wordmark />
          <button className="ic" aria-label="Menu sluiten" onClick={() => setDrawer(false)}><IconClose /></button>
        </div>
        <nav aria-label="Mobiel menu">
          {NAV.map((n) => (
            <a key={n.label} href={n.href} onClick={() => setDrawer(false)}>{n.label}</a>
          ))}
        </nav>
        <div className="drawer-social">
          <a href="#" aria-label="Instagram">Instagram</a>
          <a href="#" aria-label="TikTok">TikTok</a>
          <a href="#" aria-label="WhatsApp">WhatsApp</a>
        </div>
      </aside>
    </>
  );
}
