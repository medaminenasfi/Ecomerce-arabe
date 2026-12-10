import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { products, getProduct, categoryNames } from "@/lib/data";
import { absoluteUrl, defaultOpenGraph, siteConfig } from "@/lib/site";
import { ProductDetail } from "./product-detail";

type Params = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(Number(id));
  if (!product) return { title: "المنتج غير موجود" };
  const url = `/products/${product.id}/`;
  const title = `${product.name} — ${categoryNames[product.category]}`;
  const description = `${product.description} السعر: ${product.price} ر.س. شحن مجاني للطلبات التي تتجاوز 200 ريال.`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...defaultOpenGraph,
      url,
      title: `${title} | ${siteConfig.name}`,
      description,
      images: [{ url: product.image, width: 1024, height: 1024, alt: product.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [product.image] },
  };
}

export default async function ProductPage({ params }: Params) {
  const { id } = await params;
  const product = getProduct(Number(id));
  if (!product) notFound();

  const related = [
    ...products.filter((p) => p.id !== product.id && p.category === product.category),
    ...products.filter((p) => p.id !== product.id && p.category !== product.category),
  ].slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: absoluteUrl(product.image),
    sku: `MTJ-${product.id}`,
    category: categoryNames[product.category],
    brand: { "@type": "Brand", name: siteConfig.name },
    offers: {
      "@type": "Offer",
      url: absoluteUrl(`/products/${product.id}/`),
      priceCurrency: "SAR",
      price: product.price,
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main className="flex-1">
        <ProductDetail product={product} related={related} />
      </main>
      <Footer />
    </div>
  );
}
