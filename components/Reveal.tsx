"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const base: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EASE, delay: i * 0.08 },
  }),
};

/** Scroll-reveal wrapper powered by Framer Motion. `i` staggers siblings. */
export default function Reveal({
  children,
  i = 0,
  as = "div",
  className,
  amount = 0.25,
  style,
}: {
  children: ReactNode;
  i?: number;
  as?: "div" | "section" | "li" | "span";
  className?: string;
  amount?: number;
  style?: React.CSSProperties;
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      style={style}
      custom={i}
      variants={base}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </M>
  );
}
