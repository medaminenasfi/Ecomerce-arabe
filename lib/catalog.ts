// Pure catalog filtering/sorting. Only type imports, so it runs under Node's test runner.
import type { Product } from "./data";

export type SortKey = "featured" | "price-asc" | "price-desc" | "discount";

/** Normalizes Arabic text so "أ/إ/آ", "ة/ه", "ى/ي" and diacritics match loosely. */
export function normalizeArabic(text: string): string {
  return text
    .toLowerCase()
    .replace(/[ً-ٰٟـ]/g, "") // tashkeel + tatweel
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .trim();
}

export function filterProducts(
  list: Product[],
  opts: { category?: string | null; query?: string; sort?: SortKey },
): Product[] {
  const q = normalizeArabic(opts.query ?? "");
  let result = list.filter((p) => {
    if (opts.category && p.category !== opts.category) return false;
    if (q && !normalizeArabic(`${p.name} ${p.description}`).includes(q)) return false;
    return true;
  });

  const off = (p: Product) => (p.originalPrice ? 1 - p.price / p.originalPrice : 0);
  switch (opts.sort) {
    case "price-asc":
      result = [...result].sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      result = [...result].sort((a, b) => b.price - a.price);
      break;
    case "discount":
      result = [...result].sort((a, b) => off(b) - off(a));
      break;
  }
  return result;
}
