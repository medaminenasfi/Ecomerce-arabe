"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Menu, Search, Home, Shirt, Mail, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger, SheetDescription } from "@/components/ui/sheet";
import { useCart } from "@/components/cart-provider";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "الرئيسية", href: "/", icon: Home },
  { name: "المنتجات", href: "/products", icon: Shirt },
  { name: "تواصل معنا", href: "/contact", icon: Mail },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

export function Header() {
  const pathname = usePathname();
  const { count, hydrated } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [bump, setBump] = useState(false);
  const prevCount = useRef(count);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(y > 12);
        setProgress(max > 0 ? Math.min(1, y / max) : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Bump the badge whenever the cart count grows.
  useEffect(() => {
    if (hydrated && count > prevCount.current) {
      setBump(true);
      const t = setTimeout(() => setBump(false), 500);
      prevCount.current = count;
      return () => clearTimeout(t);
    }
    prevCount.current = count;
  }, [count, hydrated]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b transition-all duration-300",
        scrolled
          ? "border-border bg-background/85 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.15)] backdrop-blur-xl"
          : "border-transparent bg-background/60 backdrop-blur",
      )}
    >
      <div className="container">
        <div className={cn("flex items-center justify-between gap-4 transition-all duration-300", scrolled ? "h-14" : "h-16 md:h-20")}>
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2" aria-label="متجري — الصفحة الرئيسية">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
              <ShoppingBag className="h-5 w-5" />
            </span>
            <span className="text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
              متجري<span className="text-accent">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="التنقل الرئيسي">
            {navigation.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "link-underline text-sm font-medium transition-colors",
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Button asChild variant="ghost" size="icon" className="hidden rounded-full sm:inline-flex">
              <Link href="/products#search" aria-label="بحث">
                <Search className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="ghost" size="icon" className="group relative rounded-full">
              <Link href="/cart" aria-label={`السلة${count ? ` (${count})` : ""}`}>
                <ShoppingBag className="h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
                {hydrated && count > 0 && (
                  <span
                    className={cn(
                      "absolute -top-0.5 -left-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-accent-foreground ring-2 ring-background",
                      bump ? "animate-bump" : "animate-pop-in",
                    )}
                  >
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </Link>
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full md:hidden" aria-label="القائمة">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[85vw] max-w-xs p-6">
                <SheetTitle className="text-2xl font-extrabold">
                  متجري<span className="text-accent">.</span>
                </SheetTitle>
                <SheetDescription className="sr-only">قائمة التنقل</SheetDescription>
                <nav className="mt-6 flex flex-col gap-2" aria-label="قائمة الجوال">
                  {navigation.map((item, i) => {
                    const active = isActive(pathname, item.href);
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        aria-current={active ? "page" : undefined}
                        style={{ animationDelay: `${120 + i * 70}ms` }}
                        className={cn(
                          "animate-in fade-in slide-in-from-right-4 fill-mode-both flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium transition-colors duration-500",
                          active ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                        )}
                      >
                        <Icon className="h-5 w-5 text-accent" />
                        {item.name}
                      </Link>
                    );
                  })}
                  <Link
                    href="/cart"
                    onClick={() => setIsOpen(false)}
                    style={{ animationDelay: "330ms" }}
                    className="animate-in fade-in slide-in-from-right-4 fill-mode-both mt-4 flex items-center justify-between rounded-xl bg-primary px-4 py-3 font-medium text-primary-foreground duration-500"
                  >
                    <span className="flex items-center gap-3">
                      <ShoppingBag className="h-5 w-5" />
                      السلة {hydrated && count > 0 ? `(${count})` : ""}
                    </span>
                    <ArrowLeft className="h-4 w-4" />
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
      {/* Scroll progress */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-0.5 origin-right bg-accent transition-transform duration-150"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
  );
}
