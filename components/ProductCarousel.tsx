"use client";

import { useRef } from "react";
import type { Product } from "./data";
import ProductCard from "./ProductCard";
import { IconArrow } from "./icons";

export default function ProductCarousel({ products, eager = false }: { products: Product[]; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    const el = ref.current;
    if (!el) return;
    const amount = Math.min(el.clientWidth * 0.8, 680);
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <div className="carousel">
      <button className="car-arrow left" aria-label="Vorige" onClick={() => scroll(-1)}>
        <IconArrow size={18} style={{ transform: "rotate(180deg)" }} />
      </button>
      <div className="car-track" ref={ref}>
        {products.map((p, i) => (
          <div className="car-item" key={p.id}>
            <ProductCard p={p} eager={eager && i < 4} />
          </div>
        ))}
      </div>
      <button className="car-arrow right" aria-label="Volgende" onClick={() => scroll(1)}>
        <IconArrow size={18} />
      </button>
    </div>
  );
}
