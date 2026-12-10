import Link from "next/link";
import { Instagram, Twitter, Facebook, Mail, Phone, MapPin, ArrowUpRight, ShoppingBag } from "lucide-react";
import { categories } from "@/lib/data";

const socials = [
  { name: "إنستغرام", icon: Instagram, href: "#" },
  { name: "إكس (تويتر)", icon: Twitter, href: "#" },
  { name: "فيسبوك", icon: Facebook, href: "#" },
];

const quickLinks = [
  { name: "الرئيسية", href: "/" },
  { name: "المنتجات", href: "/products" },
  { name: "سلة التسوق", href: "/cart" },
  { name: "تواصل معنا", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-primary text-primary-foreground">
      <div aria-hidden className="bg-dots pointer-events-none absolute inset-0 opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />

      <div className="container relative py-14">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 space-y-4 md:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-foreground text-primary">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <span className="text-2xl font-extrabold">
                متجري<span className="text-accent">.</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-primary-foreground/75">
              وجهتك المفضّلة للأزياء العصرية والملابس الفاخرة بأسعار مناسبة.
            </p>
            <div className="flex gap-3">
              {socials.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="grid h-10 w-10 place-items-center rounded-full border border-primary-foreground/20 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-accent hover:text-accent-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-bold">روابط سريعة</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block transition-all duration-300 hover:-translate-x-1 hover:text-primary-foreground">
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-bold">الأقسام</h4>
            <ul className="space-y-2.5 text-sm text-primary-foreground/75">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="inline-block transition-all duration-300 hover:-translate-x-1 hover:text-primary-foreground"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 space-y-4 md:col-span-1">
            <h4 className="font-bold">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/75">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href="mailto:info@matjari.com" dir="ltr" className="hover:text-primary-foreground">
                  info@matjari.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href="tel:+966501234567" dir="ltr" className="hover:text-primary-foreground">
                  +966 50 123 4567
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-accent" />
                الرياض، المملكة العربية السعودية
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/15 pt-8 text-sm text-primary-foreground/60 sm:flex-row">
          <p>© {year} متجري. جميع الحقوق محفوظة.</p>
          <a
            href="https://mohamedamine-dev.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="group inline-flex items-center gap-1.5 rounded-full border border-primary-foreground/15 px-4 py-1.5 transition-all duration-300 hover:border-accent hover:text-primary-foreground"
          >
            <span>Designed &amp; built by</span>
            <span className="font-bold text-primary-foreground">
              MA<span className="text-accent">.dev</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
