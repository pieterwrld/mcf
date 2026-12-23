import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionView, { type CollectionBase } from "@/components/CollectionView";

type Entry = { title: string; base: CollectionBase; img: string; intro: string };

const COLL: Record<string, Entry> = {
  "nieuwe-collectie": { title: "Nieuwe collectie", base: { newest: true }, img: "/hero/slide2.webp", intro: "De nieuwste drops, als eerste binnen bij Marca Fashion." },
  sneakers: { title: "Sneakers", base: { cat: "Sneakers" }, img: "/cats/sneakers.webp", intro: "Streetwear meets luxury. De meest gewilde silhouetten van de topmerken." },
  kleding: { title: "Kleding", base: { cat: "Kleding" }, img: "/cats/tshirts.webp", intro: "Premium essentials, van statement tees tot verfijnde knitwear." },
  jassen: { title: "Jassen", base: { cat: "Jassen" }, img: "/hero/slide1.webp", intro: "Iconische outerwear die warm houdt zonder in te leveren op stijl." },
  accessoires: { title: "Accessoires", base: { cat: "Accessoires" }, img: "/cats/accessoires.webp", intro: "De finishing touch, van tassen tot de kleine details." },
  sale: { title: "Sale", base: { sale: true }, img: "/hero/slide3.webp", intro: "Tijdelijke kortingen op geselecteerde items. Op is op." },
  alle: { title: "Alle producten", base: {}, img: "/hero/slide2.webp", intro: "De volledige Marca Fashion collectie op een rij." },
};

export function generateStaticParams() {
  return Object.keys(COLL).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = COLL[slug];
  if (!e) return { title: "Collectie — Marca Fashion" };
  return { title: `${e.title} — Marca Fashion`, description: e.intro };
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = COLL[slug];
  if (!e) notFound();
  return (
    <Suspense fallback={<div className="coll-loading" />}>
      <CollectionView title={e.title} intro={e.intro} base={e.base} heroImg={e.img} />
    </Suspense>
  );
}
