import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container flex flex-1 items-center justify-center py-20">
        <div className="animate-page-in max-w-md space-y-6 text-center">
          <span className="animate-float mx-auto grid h-24 w-24 place-items-center rounded-full bg-secondary text-accent">
            <SearchX className="h-11 w-11" />
          </span>
          <p className="text-gradient text-6xl font-extrabold">404</p>
          <h1 className="text-2xl font-extrabold text-foreground">الصفحة غير موجودة</h1>
          <p className="text-muted-foreground">عذرًا، لم نتمكن من العثور على الصفحة التي تبحث عنها.</p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button asChild size="lg" className="gap-2 rounded-full">
              <Link href="/products">
                تصفّح المنتجات
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full bg-transparent">
              <Link href="/">العودة إلى الرئيسية</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
