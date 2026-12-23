"use client";

import { useEffect, useState } from "react";

function WhatsAppIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M17.5 14.4c-.3-.15-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.15-.19.28-.73.93-.9 1.12-.16.19-.33.21-.61.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.29-.02-.44.13-.59.13-.13.29-.33.44-.5.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.08-.15-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49l-.55-.01c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.76 1.17 2.95c.14.19 2.01 3.07 4.88 4.3.68.3 1.21.47 1.63.6.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33zM12 2a10 10 0 00-8.6 15.05L2 22l5.05-1.32A10 10 0 1012 2z" />
    </svg>
  );
}

export default function SiteExtras() {
  const [pop, setPop] = useState(false);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    try { if (localStorage.getItem("mcf_news_seen")) return; } catch { return; }
    const t = setTimeout(() => setPop(true), 10000);
    return () => clearTimeout(t);
  }, []);

  function close() {
    setPop(false);
    try { localStorage.setItem("mcf_news_seen", "1"); } catch { /* ignore */ }
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (email.includes("@")) {
      setDone(true);
      try { localStorage.setItem("mcf_news_seen", "1"); } catch { /* ignore */ }
      setTimeout(() => setPop(false), 2400);
    }
  }

  return (
    <>
      <a
        className="wa-float"
        href="https://wa.me/31634433484"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat met ons op WhatsApp"
      >
        <span className="wa-tip">Hulp nodig? Chat met ons</span>
        <WhatsAppIcon />
      </a>

      {pop && (
        <div className="np-overlay" onClick={close}>
          <div className="np" role="dialog" aria-label="Nieuwsbrief" onClick={(e) => e.stopPropagation()}>
            <button className="np-close" aria-label="Sluiten" onClick={close}>×</button>
            {done ? (
              <div className="np-done">
                <h3>Gelukt!</h3>
                <p>Check je inbox voor je kortingscode.</p>
              </div>
            ) : (
              <>
                <p className="np-eyebrow">Welkom bij Marca</p>
                <h3>10% korting op je <span className="ital gold">eerste bestelling</span></h3>
                <p className="np-sub">Schrijf je in en ontvang direct je persoonlijke kortingscode.</p>
                <form className="np-form" onSubmit={submit}>
                  <input type="email" required placeholder="Jouw e-mailadres" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="E-mailadres" />
                  <button type="submit" className="btn btn-gold">Verstuur code</button>
                </form>
                <button className="np-decline" onClick={close}>Nee, bedankt</button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
