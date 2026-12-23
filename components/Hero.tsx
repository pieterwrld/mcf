"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { requestShopFilter, type ShopFilter } from "./shop";
import { IconArrow, IconTruck } from "./icons";

type Slide = {
  img: string;
  video?: string;
  eyebrow: string;
  words: string[];
  under: string;
  sub: string;
  btns: { label: string; f: ShopFilter }[];
};

const SLIDES: Slide[] = [
  {
    img: "/hero/poster.webp",
    video: "/hero/hero.mp4",
    eyebrow: "Nieuwe collectie · Winter 2026",
    words: ["Luxury", "never", "goes"],
    under: "out of fashion",
    sub: "Ontdek de nieuwste premium collectie, met gratis verzending vanaf € 100.",
    btns: [
      { label: "Shop truien", f: { cat: "Kleding", sub: "Truien & Hoodies" } },
      { label: "Shop jassen", f: { cat: "Jassen" } },
    ],
  },
  {
    img: "/hero/slide2.webp",
    eyebrow: "Sneakers & iconen",
    words: ["Ontdek", "de beste"],
    under: "sneakers",
    sub: "De nieuwste drops uit de topcollecties, direct uit voorraad leverbaar.",
    btns: [
      { label: "Shop sneakers", f: { cat: "Sneakers" } },
      { label: "Shop slippers", f: { cat: "Sneakers", sub: "Slippers" } },
    ],
  },
  {
    img: "/hero/slide3.webp",
    eyebrow: "Topmerken",
    words: ["Bekijk de"],
    under: "bestsellers",
    sub: "Waar iedereen mee wegloopt, van Dior tot Louis Vuitton.",
    btns: [
      { label: "Shop bestsellers", f: { cat: "Alle" } },
      { label: "Bekijk alles", f: { cat: "Alle" } },
    ],
  },
];

const DURATION = 6500;
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

function goShop(f: ShopFilter) {
  requestShopFilter(f);
  const el = document.getElementById("shop");
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: Element, o?: object) => void } }).__lenis;
  if (el && lenis) lenis.scrollTo(el, { offset: -70 });
  else el?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Hero() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback((n: number) => {
    setI(() => (n + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (reduce) return;
    timer.current = setTimeout(() => go(i + 1), DURATION);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [i, go, reduce]);

  const s = SLIDES[i];
  const wordParent = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } };
  const word = {
    hidden: { y: "110%", opacity: 0 },
    show: { y: "0%", opacity: 1, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <section className="hero" aria-roledescription="carousel">
      <div className="hero-slides">
        <AnimatePresence initial={false}>
          <motion.div
            key={i}
            className="hslide"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.0, transition: { opacity: { duration: 0.9 }, scale: { duration: 7, ease: "easeOut" } } }}
            exit={{ opacity: 0, transition: { duration: 0.9 } }}
          >
            {s.video ? (
              <video className="hero-video" src={s.video} poster={s.img} autoPlay muted loop playsInline preload="auto" />
            ) : (
              <img src={s.img} alt="" fetchPriority={i === 0 ? "high" : "auto"} />
            )}
          </motion.div>
        </AnimatePresence>
        <div className="hero-veil" />
        <div className="hero-grain" />
      </div>

      <div className="wrap hero-inner">
        <motion.div key={`txt-${i}`} className="hero-text" initial="hidden" animate="show">
          <motion.div className="hero-rev" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}>
            <Stars /> <span><b>1.000+</b> tevreden klanten</span>
          </motion.div>

          <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.05 } }}>
            {s.eyebrow}
          </motion.p>

          <h1>
            <motion.span className="hero-h1-lines" variants={wordParent} initial="hidden" animate="show">
              {s.words.map((w, k) => (
                <span className="hl-mask" key={k}>
                  <motion.span className="hl-word" variants={word}>{w}{" "}</motion.span>
                </span>
              ))}
              <span className="hl-mask">
                <motion.span className="hl-word hl-gold" variants={word}>{s.under}</motion.span>
              </span>
            </motion.span>
          </h1>

          <motion.p className="hero-sub" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.5 } }}>
            {s.sub}
          </motion.p>

          <motion.div className="hero-cta" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.55, delay: 0.6 } }}>
            <button className="btn btn-gold" onClick={() => goShop(s.btns[0].f)}>{s.btns[0].label}</button>
            <button className="btn btn-outlight" onClick={() => goShop(s.btns[1].f)}>{s.btns[1].label}</button>
          </motion.div>

          <motion.div className="hero-usps" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.75 } }}>
            <span className="husp"><IconTruck size={17} /> Gratis verzending vanaf € 100</span>
            <span className="husp"><StarMini /> Trustpilot <b>4,8</b>/5</span>
          </motion.div>
        </motion.div>
      </div>

      <div className="wrap hero-bar">
        <div className="hero-count">
          <span className="hc-num">0{i + 1}</span>
          <span className="hc-track"><motion.span key={i} className="hc-fill" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: reduce ? 0 : DURATION / 1000, ease: "linear" }} /></span>
          <span className="hc-tot">0{SLIDES.length}</span>
        </div>
        <div className="hero-arrows">
          <button className="hero-arrow" aria-label="Vorige" onClick={() => go(i - 1)}><IconArrow size={18} style={{ transform: "rotate(180deg)" }} /></button>
          <button className="hero-arrow" aria-label="Volgende" onClick={() => go(i + 1)}><IconArrow size={18} /></button>
        </div>
      </div>
    </section>
  );
}

function Stars() {
  return (
    <span className="stars gold" aria-hidden>
      {Array.from({ length: 5 }).map((_, k) => (
        <svg key={k} width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.9l1.4-6.7-5-4.6 6.8-.7z" /></svg>
      ))}
    </span>
  );
}

function StarMini() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2l2.9 6.3 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.9l1.4-6.7-5-4.6 6.8-.7z" /></svg>
  );
}
