import { IconTruck, IconClock, IconShield, IconReturn } from "./icons";

const USPS = [
  { Ic: IconTruck, t: "Gratis verzending", s: "Vanaf € 100 in NL & BE" },
  { Ic: IconClock, t: "Snelle levering", s: "Besteld voor 17:00, morgen in huis" },
  { Ic: IconShield, t: "Veilig betalen", s: "iDEAL, Bancontact & meer" },
  { Ic: IconReturn, t: "14 dagen retour", s: "Niet tevreden? Geld terug" },
];

export default function WhyMarca() {
  return (
    <section className="why">
      <img className="why-bg" src="/why/why.webp" alt="" loading="lazy" />
      <div className="why-veil" />
      <div className="wrap why-inner">
        <div className="sec-head rv">
          <p className="eyebrow light">Waarom Marca</p>
          <h2>Waarom <span className="ital gold">Marca Fashion</span></h2>
        </div>
        <div className="why-grid">
          {USPS.map(({ Ic, t, s }, i) => (
            <div className={`why-item rv d${i + 1}`} key={t}>
              <span className="why-ic"><Ic size={26} /></span>
              <div><b>{t}</b><span>{s}</span></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
