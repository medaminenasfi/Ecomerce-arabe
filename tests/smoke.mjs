// Smoke test: hits every route of a running server and checks status + key content.
// Usage: npm run build && npm run preview   (in another terminal)  then  npm run test:smoke
// Override the target with BASE_URL=http://localhost:4000 npm run test:smoke
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const checks = [
  { path: "/", status: 200, includes: ["تسوّق أفضل الأزياء", "منتجات مميّزة", "mohamedamine-dev.onrender.com", 'dir="rtl"'] },
  { path: "/products", status: 200, includes: ["جميع المنتجات"] },
  { path: "/products?category=women", status: 200, includes: ["جميع المنتجات"] },
  { path: "/products/1", status: 200, includes: ["بليزر كتان فاخر", "اختر المقاس"] },
  { path: "/products/999", status: 404, includes: ["الصفحة غير موجودة"] },
  { path: "/cart", status: 200, includes: ["سلة التسوق"] },
  { path: "/contact", status: 200, includes: ["أرسل رسالة"] },
  { path: "/icon.svg", status: 200, includes: ["<svg"] },
  { path: "/sitemap.xml", status: 200, includes: ["/products/1/"] },
  { path: "/robots.txt", status: 200, includes: ["Sitemap:"] },
  { path: "/manifest.webmanifest", status: 200, includes: ["متجري"] },
  { path: "/opengraph-image.png", status: 200, type: "image/png" },
  { path: "/apple-icon.png", status: 200, type: "image/png" },
  { path: "/does-not-exist", status: 404, includes: ["404"] },
];

let failed = 0;
for (const c of checks) {
  try {
    const res = await fetch(BASE + c.path);
    const body = c.type ? "" : await res.text();
    const missing = (c.includes ?? []).filter((s) => !body.includes(s));
    if (c.type && !res.headers.get("content-type")?.startsWith(c.type)) missing.push(`content-type ${c.type}`);
    const ok = res.status === c.status && missing.length === 0;
    if (!ok) failed++;
    console.log(`${ok ? "✔" : "✘"} ${c.path} → ${res.status}${missing.length ? `  missing: ${missing.join(", ")}` : ""}`);
  } catch (err) {
    failed++;
    console.log(`✘ ${c.path} → ${err.message}`);
  }
}
console.log(failed ? `\n${failed} check(s) failed` : "\nAll smoke checks passed");
process.exit(failed ? 1 : 0);
