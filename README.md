# متجري · Matjari — Arabic Fashion Store

![Status: work in progress](https://img.shields.io/badge/status-work%20in%20progress-orange) ![Type: front-end demo](https://img.shields.io/badge/type-front--end%20demo-blue)

> 🚧 **Work in progress.** This is a front‑end demo: checkout, the contact form and the wishlist are not connected to a backend yet, and the catalog is sample data.

A fully responsive, right‑to‑left (RTL) Arabic e‑commerce storefront for a fashion brand, built with **Next.js 16**, **React 19** and **Tailwind CSS 4**.

> Designed & built by **[MA.dev](https://mohamedamine-dev.onrender.com)**

---

## ✨ Features

| Area | What you get |
| --- | --- |
| **Home** | Animated hero (gradient headline, floating cards, animated counters), category marquee, feature cards, featured products, "why us" section, testimonials and a CTA banner |
| **Catalog** (`/products`) | Live search with Arabic‑aware matching (أ/إ/آ, ة/ه, ى/ي, diacritics), category chips, sorting (price ↑/↓, biggest discount), 3/4‑column toggle. Filters are kept in the URL (`?category=women&q=كتان&sort=price-asc`) |
| **Product page** (`/products/[id]`) | Statically generated pages with per‑product metadata, hover zoom, size picker with validation, quantity stepper, wishlist toggle, related products |
| **Cart** (`/cart`) | Persistent cart (localStorage) shared across pages, a live header badge, a free‑shipping progress bar, the promo code `WELCOME10` (10% off) and animated item removal |
| **Contact** (`/contact`) | Accessible form with loading and success states |
| **404** | Custom Arabic not‑found page |

### Design & motion
- Scroll‑reveal system (`<Animated />`) with `fade-up/down/left/right`, `zoom`, `blur-up`. It is CSS‑driven and GPU‑friendly.
- Sticky header that shrinks on scroll, with a reading‑progress bar and active‑link underline.
- Hover lift, card shine, image zoom, cart‑badge bump, toast notifications (Sonner).
- **`prefers-reduced-motion` is respected**: all motion is disabled for users who ask for it.

### Responsive & RTL
- Mobile‑first layout tested at **320 px, 375 px, 768 px and 1440 px** with zero horizontal overflow.
- Logical CSS properties, RTL‑correct arrows, and LTR isolation for emails, phone numbers and prices.
- Proofread Modern Standard Arabic copy, with correct number–noun agreement (منتج واحد، منتجان، 3 منتجات، 11 منتجًا…).

---

## 🧱 Tech stack

- **Framework:** Next.js 16 (App Router, Turbopack, SSG)
- **UI:** React 19, Tailwind CSS 4, Radix UI / shadcn components (`components/ui`)
- **Icons:** lucide-react · **Toasts:** sonner · **Fonts:** Tajawal + Noto Sans Arabic
- **Tests:** Node's built‑in test runner (no extra dependencies)

## 📁 Structure

```
app/
  page.tsx                 # Home
  products/page.tsx        # Catalog (server) → products-view.tsx (client)
  products/[id]/           # Product page (SSG) → product-detail.tsx
  cart/                    # Cart page → cart-view.tsx
  contact/                 # Contact page → contact-view.tsx
  not-found.tsx, icon.svg, layout.tsx, globals.css
components/
  header.tsx, footer.tsx, product-card.tsx, page-hero.tsx
  animated.tsx, count-up.tsx, cart-provider.tsx
  ui/                      # shadcn/Radix primitives
lib/
  data.ts                  # products, categories, testimonials
  cart.ts                  # pure cart reducer + totals (tested)
  catalog.ts               # search / filter / sort (tested)
  format.ts                # prices + Arabic plurals (tested)
tests/
  unit.test.mjs            # unit tests
  smoke.mjs                # HTTP smoke test against a running server
```

## 🚀 Getting started

Requires **Node.js ≥ 22.18** (for native TypeScript in tests).

```bash
npm install
npm run dev          # http://localhost:3000
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (type errors fail the build) |
| `npm start` / `npm run preview` | Serve the exported `out/` folder locally (behaves like Render Static Sites) |
| `npm run typecheck` | TypeScript check |
| `npm test` | Unit tests (cart logic, totals and promo codes, Arabic plurals, search, filters, sorting) |
| `npm run test:smoke` | Requests every route on a running server and checks status codes and content (`BASE_URL` overrides the default `http://localhost:3000`) |

```bash
npm run build && npm run preview   # terminal 1
npm run test:smoke              # terminal 2
```

## 🌍 Deploy on Render (Static Site)

The app is a **static export** (`output: "export"`): `npm run build` writes plain HTML/CSS/JS to `out/`. Render serves it free from its CDN, with no server and no cold starts.

**Option A: Blueprint.** Render → **New → Blueprint** → select the repo. `render.yaml` configures everything.

**Option B: Manual.** Render → **New → Static Site** → connect the repo and fill in:

| Field | Value |
| --- | --- |
| Repository | `https://github.com/medaminenasfi/Ecomerce-arabe` |
| Branch | `main` |
| Root Directory | *(leave empty)* |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `out` |
| Env var `NODE_VERSION` | `22.18.0` |
| Env var `NEXT_PUBLIC_SITE_URL` | `https://matjari-store.onrender.com` (or your custom domain) |

`NEXT_PUBLIC_SITE_URL` is baked in at build time (canonical URLs, `sitemap.xml`, `robots.txt`, social cards), so redeploy after changing it.

## 🔎 SEO

- Per‑page titles, descriptions and canonical URLs, plus Open Graph and Twitter cards. Locale is `ar_SA` and the language is RTL.
- A 1200×630 social image (`/opengraph-image.png`). Product pages use their product photo instead.
- JSON‑LD structured data: `ClothingStore` sitewide, `Product` + `Offer` on product pages.
- `sitemap.xml`, `robots.txt` (the cart is `noindex`), a web app manifest, and an Apple touch icon.

## 🛠 Customising

- **Products / categories:** edit `lib/data.ts`. Category counts are calculated automatically.
- **Shipping threshold, fee, promo codes:** constants at the top of `lib/cart.ts`.
- **Colours & radius:** CSS variables in `app/globals.css`.
- **Checkout & contact form** are demo‑only; connect them to your payment provider or an API route.

---

<p align="center">Designed &amp; built by <a href="https://mohamedamine-dev.onrender.com"><b>MA.dev</b></a></p>
