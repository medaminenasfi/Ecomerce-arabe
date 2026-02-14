# Arabic Fashion Ecommerce

A full landing and storefront experience for an Arabic-language fashion brand. Built with Next.js 16 and Tailwind CSS, it highlights hero storytelling, featured products, testimonials, and deep product browsing flows (catalog, product details, cart, contact).

## Tech stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript + React 19
- **Styling:** Tailwind CSS 4 with custom utility classes & CSS animations
- **UI primitives:** Radix UI + shadcn-inspired components located in `components/ui`
- **State/data helpers:** Local `lib/data.ts` feed for products/testimonials/features
- **Icons:** Lucide React set (ArrowLeft, Truck, Shield, etc.)

## Core experiences

1. **Hero + storytelling** with animated copy, CTA buttons, and a highlighted product shot.
2. **Feature grid** mapping selling points (shipping, returns, support, warranty) using iconography.
3. **Featured products** using `<ProductCard />` with hover animations and quick CTA.
4. **Why choose us** section combining numbered list + lifestyle imagery.
5. **Testimonials** carousel-style grid with Arabic quotes and rating stars.
6. **CTA banner** leading customers deeper into the catalog flow.
7. Dedicated routes: `/products`, `/products/[id]`, `/cart`, `/contact` for a richer UX.
