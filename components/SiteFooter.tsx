"use client";

import Link from "next/link";
import { useState } from "react";
import { IconInstagram, IconTikTok, IconSnapchat } from "./icons";
import PayBadges from "./PayBadges";

const COLS: { title: string; links: { label: string; href: string }[] }[] = [
  { title: "Shop", links: [
    { label: "Sneakers", href: "/collectie/sneakers" },
    { label: "Kleding", href: "/collectie/kleding" },
    { label: "Jassen", href: "/collectie/jassen" },
    { label: "Accessoires", href: "/collectie/accessoires" },
    { label: "Sale", href: "/collectie/sale" },
    { label: "Nieuwe collectie", href: "/collectie/nieuwe-collectie" },
  ] },
  { title: "Klantenservice", links: ["Verzending & levering", "Retourneren", "Maattabel", "Contact", "FAQ"].map((l) => ({ label: l, href: "#" })) },
  { title: "Over Marca", links: ["Over ons", "Trustpilot reviews", "Instagram", "TikTok"].map((l) => ({ label: l, href: "#" })) },
];

export default function SiteFooter() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" className="brandmark footer-logo" aria-label="Marca Fashion">
              <img src="/brand/logo-light.png" alt="Marca Fashion" width={190} height={30} />
            </Link>
            <p>Premium fashion en de meest exclusieve merken, zorgvuldig geselecteerd en met gratis verzending bezorgd in heel Nederland en België.</p>
            <div className="pay-block">
              <span className="pay-label">Veilig betalen met</span>
              <PayBadges />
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
                  <li key={l.label}><Link href={l.href}>{l.label}</Link></li>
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
