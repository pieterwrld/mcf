"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { IconArrow } from "./icons";

/* Generic horizontal carousel: scroll track + arrows, optional dot indicators.
   Used for brand tiles and reviews. Products use ProductCarousel. */
export default function Carousel({
  children,
  dots = false,
  arrowsOnMobile = false,
  gap = 16,
}: {
  children: ReactNode;
  dots?: boolean;
  arrowsOnMobile?: boolean;
  gap?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const count = Children.count(children);

  function step() {
    const el = ref.current;
    if (!el) return gap + 280;
    const first = el.firstElementChild as HTMLElement | null;
    return first ? first.getBoundingClientRect().width + gap : gap + 280;
  }
  function scrollDir(d: number) {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: d * Math.max(step(), el.clientWidth * 0.8), behavior: "smooth" });
  }
  function toDot(i: number) {
    ref.current?.scrollTo({ left: i * step(), behavior: "smooth" });
  }
  function onScroll() {
    const el = ref.current;
    if (!el) return;
    setIdx(Math.min(count - 1, Math.round(el.scrollLeft / step())));
  }
  useEffect(() => { onScroll(); /* eslint-disable-next-line */ }, []);

  return (
    <div className={`carousel${arrowsOnMobile ? " arrows-mobile" : ""}`}>
      <button className="car-arrow left" aria-label="Vorige" onClick={() => scrollDir(-1)}>
        <IconArrow size={18} style={{ transform: "rotate(180deg)" }} />
      </button>
      <div className="car-track" ref={ref} onScroll={onScroll} style={{ gap }}>
        {children}
      </div>
      <button className="car-arrow right" aria-label="Volgende" onClick={() => scrollDir(1)}>
        <IconArrow size={18} />
      </button>
      {dots && count > 1 && (
        <div className="car-dots">
          {Array.from({ length: count }).map((_, i) => (
            <button key={i} className={`cdot${i === idx ? " on" : ""}`} aria-label={`Ga naar ${i + 1}`} onClick={() => toDot(i)} />
          ))}
        </div>
      )}
    </div>
  );
}
