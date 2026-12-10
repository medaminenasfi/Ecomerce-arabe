import { Suspense } from "react";
import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";
import { ProductsView } from "./products-view";

export const metadata: Metadata = pageMetadata({
  title: "جميع المنتجات",
  description: "تصفّح مجموعتنا الكاملة من الأزياء العصرية للرجال والنساء: بليزرات، فساتين، قمصان، معاطف والمزيد بأفضل الأسعار.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PageHero
          title="جميع المنتجات"
          subtitle="اكتشف مجموعتنا الكاملة من الأزياء العصرية"
          crumbs={[{ name: "المنتجات" }]}
        />
        <Suspense fallback={<div className="container py-24 text-center text-muted-foreground">جارٍ التحميل…</div>}>
          <ProductsView />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
