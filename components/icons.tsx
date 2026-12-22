import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconTruck = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="1.6" /><circle cx="17.5" cy="18" r="1.6" /></svg>
);
export const IconClock = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>
);
export const IconShield = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 3l7 3v5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z" /><path d="M9.2 12l2 2 3.6-3.8" /></svg>
);
export const IconReturn = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M4 9a8 8 0 0 1 14-3l2 2" /><path d="M20 4v4h-4" /><path d="M20 15a8 8 0 0 1-14 3l-2-2" /><path d="M4 20v-4h4" /></svg>
);
export const IconStar = ({ size = 16, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2.6l2.9 5.9 6.5.95-4.7 4.58 1.1 6.47L12 17.9l-5.8 3.07 1.1-6.47-4.7-4.58 6.5-.95z" /></svg>
);
export const IconHeart = ({ size = 20, filled = false, ...p }: P & { filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20s-7-4.4-9.2-8.3C1.3 8.9 2.5 5.8 5.5 5.3c1.9-.3 3.5.8 4.5 2.1 1-1.3 2.6-2.4 4.5-2.1 3 .5 4.2 3.6 2.7 6.4C19 15.6 12 20 12 20z" /></svg>
);
export const IconSearch = ({ size = 20, ...p }: P) => (
  <svg {...base(size)} {...p}><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.2-3.2" /></svg>
);
export const IconCart = ({ size = 20, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M5 7h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z" /><path d="M8.5 7a3.5 3.5 0 0 1 7 0" /></svg>
);
export const IconMenu = ({ size = 22, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 6h18M3 12h18M3 18h18" /></svg>
);
export const IconClose = ({ size = 22, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
export const IconChevronDown = ({ size = 22, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M6 9l6 6 6-6" /></svg>
);
export const IconCheck = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M4 12l5 5 11-11" /></svg>
);
export const IconArrow = ({ size = 16, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);
export const IconTag = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M3 12V4h8l9 9-7 7-9-9z" /><circle cx="7.5" cy="7.5" r="1.4" /></svg>
);
export const IconBox = ({ size = 24, ...p }: P) => (
  <svg {...base(size)} {...p}><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z" /><path d="M4 7.5l8 4.5 8-4.5M12 12v9" /></svg>
);
export const IconWhatsApp = ({ size = 28, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#fff" {...p}><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 0 1 0 16 8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-2.7 4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.8 2.9 4.5 3.9 2.2.9 2.7.7 3.2.6.5 0 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2-.1-.1-.3-.2-.6-.3l-1.5-.8c-.2-.1-.4-.1-.6.1l-.7.9c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.8-.1-.2 0-.4.1-.5l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.8-1.9c-.2-.4-.4-.4-.6-.4z" /></svg>
);
export const IconInstagram = ({ size = 18, ...p }: P) => (
  <svg {...base(size)} {...p}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" /></svg>
);
export const IconTikTok = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.5c-1.2 0-2.4-.4-3.4-1v5.9c0 3.1-2.3 5.3-5.2 5.3a5 5 0 0 1 0-10c.3 0 .6 0 .9.1v2.7a2.3 2.3 0 1 0 1.6 2.2V3z" /></svg>
);
export const IconSnapchat = ({ size = 18, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 2c2.3 0 4 1.8 4.1 4.1 0 .7 0 1.4-.1 2 .3.2.7.2 1.1 0 .7-.3 1.4.6 1 1.2-.4.6-1.3.9-1.9 1.2-.3.6.9 2.5 2.9 3.1.5.2.5.8 0 1-.5.3-1.2.3-1.6.7-.2.3 0 .8-.5.9-.6.1-1.2-.3-1.9-.1-.6.2-1.1 1-2.6 1s-2-.8-2.6-1c-.7-.2-1.3.2-1.9.1-.5-.1-.3-.6-.5-.9-.4-.4-1.1-.4-1.6-.7-.5-.2-.5-.8 0-1 2-.6 3.2-2.5 2.9-3.1-.6-.3-1.5-.6-1.9-1.2-.4-.6.3-1.5 1-1.2.4.2.8.2 1.1 0-.1-.6-.1-1.3-.1-2C8 3.8 9.7 2 12 2z" /></svg>
);
