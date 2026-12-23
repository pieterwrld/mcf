import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS, type Product } from "@/components/data";
import { eur } from "@/components/lib";
import ProductPage from "@/components/ProductPage";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: String(p.id) }));
}

function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => String(p.id) === slug);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Product niet gevonden — Marca Fashion" };
  return {
    title: `${p.name} — ${p.brand} | Marca Fashion`,
    description: `${p.name} van ${p.brand} voor ${eur(p.price)}. Gratis verzending vanaf € 100 en 14 dagen retour bij Marca Fashion.`,
  };
}

function relatedFor(p: Product): Product[] {
  const sameBrand = PRODUCTS.filter((x) => x.id !== p.id && x.brand === p.brand);
  const sameCat = PRODUCTS.filter((x) => x.id !== p.id && x.g === p.g && x.brand !== p.brand);
  const seen = new Set<number>();
  const out: Product[] = [];
  for (const x of [...sameBrand, ...sameCat]) {
    if (out.length >= 6) break;
    if (seen.has(x.id)) continue;
    seen.add(x.id);
    out.push(x);
  }
  return out;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return <ProductPage product={product} related={relatedFor(product)} />;
}
