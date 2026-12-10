// Unit tests — run with `npm test` (Node ≥ 22.18 strips TypeScript types natively).
import { test } from "node:test";
import assert from "node:assert/strict";
import { formatPrice, discountPercent, productCount, itemCount } from "../lib/format.ts";
import { cartReducer, computeTotals, cartCount, MAX_QUANTITY, SHIPPING_FEE } from "../lib/cart.ts";
import { filterProducts, normalizeArabic } from "../lib/catalog.ts";

const catalog = [
  { id: 1, name: "بليزر كتان فاخر", price: 349, originalPrice: 450, image: "", category: "men", description: "بليزر أنيق" },
  { id: 2, name: "فستان قطني أنيق", price: 279, image: "", category: "women", description: "فستان صيفي" },
  { id: 3, name: "قميص كاجوال أسود", price: 149, image: "", category: "men", description: "قميص عصري" },
  { id: 4, name: "بنطال كتان أبيض", price: 199, originalPrice: 249, image: "", category: "men", description: "بنطال مريح" },
];
const priceOf = (id) => catalog.find((p) => p.id === id)?.price;

test("formatPrice adds thousands separators and the riyal symbol", () => {
  assert.equal(formatPrice(349), "349 ر.س");
  assert.equal(formatPrice(1249.4), "1,249 ر.س");
});

test("discountPercent", () => {
  assert.equal(discountPercent(349, 450), 22);
  assert.equal(discountPercent(100), 0);
  assert.equal(discountPercent(100, 80), 0);
});

test("Arabic plural agreement for product counts", () => {
  assert.equal(productCount(0), "لا توجد منتجات");
  assert.equal(productCount(1), "منتج واحد");
  assert.equal(productCount(2), "منتجان");
  assert.equal(productCount(3), "3 منتجات");
  assert.equal(productCount(10), "10 منتجات");
  assert.equal(productCount(11), "11 منتجًا");
  assert.equal(productCount(99), "99 منتجًا");
  assert.equal(productCount(100), "100 منتج");
  assert.equal(productCount(103), "103 منتجات");
  assert.equal(itemCount(2), "قطعتان");
  assert.equal(itemCount(5), "5 قطع");
});

test("cart: add merges same product+size, keeps different sizes separate", () => {
  let s = cartReducer([], { type: "add", productId: 1, size: "M" });
  s = cartReducer(s, { type: "add", productId: 1, size: "M", quantity: 2 });
  s = cartReducer(s, { type: "add", productId: 1, size: "L" });
  assert.deepEqual(s, [
    { productId: 1, size: "M", quantity: 3 },
    { productId: 1, size: "L", quantity: 1 },
  ]);
  assert.equal(cartCount(s), 4);
});

test("cart: quantity is clamped and zero removes the line", () => {
  let s = cartReducer([], { type: "add", productId: 2, size: "S", quantity: 50 });
  assert.equal(s[0].quantity, MAX_QUANTITY);
  s = cartReducer(s, { type: "setQuantity", productId: 2, size: "S", quantity: 0 });
  assert.deepEqual(s, []);
});

test("cart: remove, clear and hydrate (ignores garbage)", () => {
  const s = [
    { productId: 1, size: "M", quantity: 1 },
    { productId: 2, size: "S", quantity: 1 },
  ];
  assert.deepEqual(cartReducer(s, { type: "remove", productId: 1, size: "M" }), [s[1]]);
  assert.deepEqual(cartReducer(s, { type: "clear" }), []);
  assert.deepEqual(cartReducer([], { type: "hydrate", items: [null, { productId: "x" }, s[0]] }), [s[0]]);
  assert.deepEqual(cartReducer([], { type: "hydrate", items: "nope" }), []);
});

test("totals: shipping fee below threshold, free above, promo applies", () => {
  const small = computeTotals([{ productId: 3, size: "M", quantity: 1 }], priceOf);
  assert.equal(small.shipping, SHIPPING_FEE);
  assert.equal(small.total, 149 + SHIPPING_FEE);
  assert.equal(small.remainingForFreeShipping, 51);

  const big = computeTotals([{ productId: 1, size: "M", quantity: 2 }], priceOf);
  assert.equal(big.shipping, 0);
  assert.equal(big.total, 698);

  const promo = computeTotals([{ productId: 1, size: "M", quantity: 2 }], priceOf, " welcome10 ");
  assert.equal(promo.discount, 70);
  assert.equal(promo.total, 628);

  const bad = computeTotals([{ productId: 1, size: "M", quantity: 1 }], priceOf, "FAKE");
  assert.equal(bad.discount, 0);

  assert.equal(computeTotals([], priceOf).total, 0);
});

test("catalog: Arabic normalization", () => {
  assert.equal(normalizeArabic("أنيقٌ"), "انيق");
  assert.equal(normalizeArabic("قطنية"), "قطنيه");
});

test("catalog: filter by category and search, then sort", () => {
  assert.deepEqual(filterProducts(catalog, { category: "women" }).map((p) => p.id), [2]);
  assert.deepEqual(filterProducts(catalog, { query: "كتان" }).map((p) => p.id), [1, 4]);
  assert.deepEqual(filterProducts(catalog, { query: "انيق" }).map((p) => p.id), [1, 2]);
  assert.deepEqual(filterProducts(catalog, { sort: "price-asc" }).map((p) => p.id), [3, 4, 2, 1]);
  assert.deepEqual(filterProducts(catalog, { sort: "price-desc" }).map((p) => p.id), [1, 2, 4, 3]);
  assert.deepEqual(filterProducts(catalog, { sort: "discount" }).map((p) => p.id).slice(0, 2), [1, 4]);
  assert.equal(filterProducts(catalog, { category: "kids" }).length, 0);
});
