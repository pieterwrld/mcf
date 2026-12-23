import type { Metadata, Viewport } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Reveals from "@/components/Reveals";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/SmoothScroll";
import SiteExtras from "@/components/SiteExtras";

export const metadata: Metadata = {
  title: "Marca Fashion — Luxury Fashion & Premium Merken",
  description:
    "Ontdek de nieuwste premium collectie van Marca Fashion. Exclusieve merken, luxe sneakers, kleding en accessoires met gratis verzending vanaf € 100.",
  keywords: ["Marca Fashion", "luxury fashion", "designer sneakers", "premium kleding"],
  openGraph: {
    title: "Marca Fashion — Luxury Fashion",
    description: "Ontdek de nieuwste premium collectie met gratis verzending.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0c0a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <CartDrawer />
        <Reveals />
        <SmoothScroll />
        <SiteExtras />
      </body>
    </html>
  );
}
