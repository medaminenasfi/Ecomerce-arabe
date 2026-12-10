// Central site configuration used by metadata, sitemap, robots and JSON-LD.
// Set NEXT_PUBLIC_SITE_URL in your hosting dashboard once you have a custom domain.
const fallbackUrl = "https://matjari-store.onrender.com";

export const siteConfig = {
  name: "متجري",
  nameLatin: "Matjari",
  url: (process.env.NEXT_PUBLIC_SITE_URL || process.env.RENDER_EXTERNAL_URL || fallbackUrl).replace(/\/$/, ""),
  title: "متجري | تسوّق أفضل الأزياء بأفضل الأسعار",
  description:
    "متجري — متجر إلكتروني عربي للأزياء والملابس العصرية للرجال والنساء. جودة عالية، أسعار منافسة، شحن مجاني للطلبات التي تتجاوز 200 ريال، وإرجاع سهل خلال 14 يومًا.",
  keywords: [
    "متجري",
    "متجر أزياء",
    "ملابس عصرية",
    "أزياء رجالية",
    "أزياء نسائية",
    "تسوق أونلاين",
    "ملابس السعودية",
    "متجر إلكتروني عربي",
    "Matjari",
    "Arabic fashion store",
  ],
  locale: "ar_SA",
  themeColor: "#2b2620",
  email: "info@matjari.com",
  phone: "+966501234567",
  author: { name: "MA.dev", url: "https://mohamedamine-dev.onrender.com" },
} as const;

export const absoluteUrl = (path = "/") => `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;

/** Page URLs end with "/" (next.config `trailingSlash: true`); files and query strings are left alone. */
export const pagePath = (path: string) => {
  const [base, query] = path.split("?");
  const withSlash = base.endsWith("/") || /\.[a-z0-9]+$/i.test(base) ? base : `${base}/`;
  return query ? `${withSlash}?${query}` : withSlash;
};

/** Shared Open Graph defaults — page-level `openGraph` replaces the parent, so spread this in. */
export const defaultOpenGraph = {
  type: "website" as const,
  locale: siteConfig.locale,
  siteName: siteConfig.name,
  images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Matjari — Arabic fashion store" }],
};

/** Builds consistent title/description/canonical/OG/Twitter tags for a page. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }) {
  const fullTitle = `${title} | ${siteConfig.name}`;
  path = pagePath(path);
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { ...defaultOpenGraph, url: path, title: fullTitle, description },
    twitter: { card: "summary_large_image" as const, title: fullTitle, description, images: ["/opengraph-image.png"] },
  };
}
