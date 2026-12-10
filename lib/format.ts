// Pure helpers for Arabic formatting. No imports so they can be unit-tested
// directly with Node's built-in test runner.

export const CURRENCY = "ر.س";

/** Formats a price like "1,249 ر.س" (Western digits, matching the rest of the UI). */
export function formatPrice(value: number): string {
  return `${Math.round(value).toLocaleString("en-US")} ${CURRENCY}`;
}

/** Discount percentage between the original and the current price. */
export function discountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round((1 - price / originalPrice) * 100);
}

/**
 * Arabic count-noun agreement.
 * 0 → "لا توجد منتجات"، 1 → "منتج واحد"، 2 → "منتجان"،
 * 3–10 → "٣ منتجات"، 11–99 → "١١ منتجًا"، 100+ → "١٠٠ منتج".
 */
export function pluralize(
  count: number,
  forms: { zero: string; one: string; two: string; few: string; many: string; other: string },
): string {
  if (count === 0) return forms.zero;
  if (count === 1) return forms.one;
  if (count === 2) return forms.two;
  const mod100 = count % 100;
  if (mod100 >= 3 && mod100 <= 10) return `${count} ${forms.few}`;
  if (mod100 >= 11 && mod100 <= 99) return `${count} ${forms.many}`;
  return `${count} ${forms.other}`;
}

export function productCount(count: number): string {
  return pluralize(count, {
    zero: "لا توجد منتجات",
    one: "منتج واحد",
    two: "منتجان",
    few: "منتجات",
    many: "منتجًا",
    other: "منتج",
  });
}

export function itemCount(count: number): string {
  return pluralize(count, {
    zero: "لا توجد قطع",
    one: "قطعة واحدة",
    two: "قطعتان",
    few: "قطع",
    many: "قطعة",
    other: "قطعة",
  });
}
