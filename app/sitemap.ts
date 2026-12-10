import type { MetadataRoute } from "next";
import { products, categories } from "@/lib/data";
import { absoluteUrl, pagePath } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: absoluteUrl(pagePath("/")), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl(pagePath("/products")), lastModified: now, changeFrequency: "daily", priority: 0.9 },
    ...categories
      .filter((c) => c.count > 0)
      .map((c) => ({
        url: absoluteUrl(pagePath(`/products?category=${c.slug}`)),
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
    ...products.map((p) => ({
      url: absoluteUrl(pagePath(`/products/${p.id}`)),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      images: [absoluteUrl(p.image)],
    })),
    { url: absoluteUrl(pagePath("/contact")), lastModified: now, changeFrequency: "yearly", priority: 0.5 },
  ];
}
