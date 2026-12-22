"use client";

import Link from "next/link";
import { useState } from "react";
import { IconInstagram, IconTikTok, IconSnapchat } from "./icons";

const COLS: { title: string; links: string[] }[] = [
  { title: "Shop", links: ["Sneakers", "Kleding", "Jassen", "Accessoires", "Sale", "Nieuwe collectie"] },
  { title: "Klantenservice", links: ["Verzending & levering", "Retourneren", "Maattabel", "Contact", "FAQ"] },
  { title: "Over Marca", links: ["Over ons", "Trustpilot reviews", "Instagram", "TikTok"] },
];

const PAY = ["iDEAL", "Bancontact", "VISA", "Mastercard", "Apple Pay"];

export default function SiteFooter() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brandmark">
              <span className="word">MARCA <b>FASHION</b></span>
              <small>Luxury Fashion</small>
            </Link>
            <p>Premium fashion en de meest exclusieve merken, zorgvuldig geselecteerd en met gratis verzending bezorgd in heel Nederland en België.</p>
            <div className="pay-icons">
              {PAY.map((p) => <span key={p} className="pay">{p}</span>)}
            </div>
          </div>

          {COLS.map((col, i) => (
            <div key={col.title} className={`fcol${open === i ? " open" : ""}`}>
              <h4 onClick={() => setOpen(open === i ? null : i)}>
                {col.title}
                <span className="fcol-toggle">+</span>
              </h4>
              <ul>
                {col.links.map((l) => (
                  <li key={l}><a href="#">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Marca Fashion. Alle rechten voorbehouden.</span>
          <div className="footer-social">
            <a href="#" aria-label="Instagram"><IconInstagram /></a>
            <a href="#" aria-label="TikTok"><IconTikTok /></a>
            <a href="#" aria-label="Snapchat"><IconSnapchat /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
