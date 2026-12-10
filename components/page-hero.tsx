import Link from "next/link";
import { ChevronLeft } from "lucide-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  crumbs?: { name: string; href?: string }[];
}

/** Banner used at the top of inner pages. */
export function PageHero({ title, subtitle, crumbs = [] }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-secondary">
      <div aria-hidden className="animate-blob pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-accent/15 blur-3xl" />
      <div className="animate-page-in container relative py-10 text-center sm:py-14">
        <nav aria-label="مسار التنقل" className="mb-3 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="transition-colors hover:text-foreground">
            الرئيسية
          </Link>
          {crumbs.map((c) => (
            <span key={c.name} className="flex items-center gap-1.5">
              <ChevronLeft className="h-3.5 w-3.5" />
              {c.href ? (
                <Link href={c.href} className="transition-colors hover:text-foreground">
                  {c.name}
                </Link>
              ) : (
                <span className="text-foreground">{c.name}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{subtitle}</p>}
      </div>
    </section>
  );
}
