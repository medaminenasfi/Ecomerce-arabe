import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { PageHero } from "@/components/page-hero";
import { pageMetadata } from "@/lib/site";
import { ContactView } from "./contact-view";

export const metadata: Metadata = pageMetadata({
  title: "تواصل معنا",
  description: "نحن هنا لمساعدتك. تواصل مع فريق متجري عبر البريد الإلكتروني أو الهاتف أو نموذج المراسلة.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <PageHero title="تواصل معنا" subtitle="نحن هنا لمساعدتك؛ تواصل معنا في أي وقت." crumbs={[{ name: "تواصل معنا" }]} />
        <ContactView />
      </main>
      <Footer />
    </div>
  );
}
