// Crisp, on-brand payment badges (inline SVG, explicit sizes). Shared by footer + PDP.

const W = 44, H = 28;
const box = { width: W, height: H, viewBox: `0 0 ${W} ${H}`, xmlns: "http://www.w3.org/2000/svg" } as const;

function Card({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span className="pay" role="img" aria-label={label}>
      <svg {...box}>
        <rect x="0.5" y="0.5" width={W - 1} height={H - 1} rx="4" fill="#fff" stroke="#e4e4e4" />
        {children}
      </svg>
    </span>
  );
}

export default function PayBadges() {
  return (
    <div className="pay-icons">
      <Card label="iDEAL">
        <text x="22" y="18" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">
          <tspan fill="#0a0a0a">i</tspan><tspan fill="#cc0066">DEAL</tspan>
        </text>
      </Card>
      <Card label="Bancontact">
        <rect x="9" y="11" width="12" height="7" rx="1.2" fill="#005498" />
        <rect x="23" y="11" width="12" height="7" rx="1.2" fill="#ffd800" />
      </Card>
      <Card label="Visa">
        <text x="22" y="18" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700" fontStyle="italic" fill="#1a1f71">VISA</text>
      </Card>
      <Card label="Mastercard">
        <circle cx="19" cy="14" r="6.5" fill="#eb001b" />
        <circle cx="27" cy="14" r="6.5" fill="#f79e1b" fillOpacity="0.9" />
      </Card>
      <Card label="Apple Pay">
        <path d="M14.1 10.3c.37-.46.62-1.08.55-1.72-.53.03-1.18.36-1.56.82-.34.4-.64 1.04-.56 1.65.6.05 1.2-.3 1.57-.75zm.54.86c-.86-.05-1.6.49-2 .49-.42 0-1.05-.46-1.73-.45-.9.01-1.72.52-2.18 1.32-.93 1.62-.24 4.02.67 5.34.44.64.97 1.36 1.67 1.34.66-.03.92-.43 1.72-.43.8 0 1.03.43 1.73.42.72-.01 1.17-.65 1.61-1.3.5-.74.71-1.46.72-1.5-.02-.01-1.38-.53-1.4-2.1-.01-1.31 1.07-1.94 1.12-1.97-.61-.9-1.57-1-1.9-1.02z" fill="#0a0a0a" />
        <text x="30" y="18" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="9.5" fontWeight="600" fill="#0a0a0a">Pay</text>
      </Card>
    </div>
  );
}
