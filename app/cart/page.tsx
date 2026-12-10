import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/page-hero";
import { CartView } from "./cart-view";

export const metadata: Metadata = {
  title: "سلة التسوق",
  alternates: { canonical: "/cart/" },
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PageHero title="سلة التسوق" crumbs={[{ name: "السلة" }]} />
        <CartView />
      </main>
      <Footer />
    </div>
  );
}
