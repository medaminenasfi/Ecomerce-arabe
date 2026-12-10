"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Grid3X3, LayoutGrid, Search, X, PackageSearch } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import { Animated } from "@/components/animated";
import { products, categories } from "@/lib/data";
import { filterProducts, type SortKey } from "@/lib/catalog";
import { productCount } from "@/lib/format";
import { cn } from "@/lib/utils";

const sortOptions: { value: SortKey; label: string }[] = [
  { value: "featured", label: "الأكثر تميّزًا" },
  { value: "price-asc", label: "السعر: من الأقل إلى الأعلى" },
  { value: "price-desc", label: "السعر: من الأعلى إلى الأقل" },
  { value: "discount", label: "أعلى خصم" },
];

export function ProductsView() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [gridCols, setGridCols] = useState<3 | 4>(3);

  const category = params.get("category");
  const query = params.get("q") ?? "";
  const sort = (params.get("sort") as SortKey) || "featured";
  const [search, setSearch] = useState(query);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const filtered = useMemo(() => filterProducts(products, { category, query, sort }), [category, query, sort]);
  const listKey = `${category}-${query}-${sort}`;

  const chip = (active: boolean) =>
    cn(
      "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
      active
        ? "border-primary bg-primary text-primary-foreground shadow-md"
        : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground",
    );

  return (
    <section className="py-10 sm:py-12">
      <div className="container">
        {/* Toolbar */}
        <div className="mb-8 space-y-4 border-b border-border pb-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="relative flex-1" htmlFor="search">
              <span className="sr-only">ابحث عن منتج</span>
              <Search className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                id="search"
                type="search"
                value={search}
                placeholder="ابحث عن منتج…"
                onChange={(e) => {
                  setSearch(e.target.value);
                  setParam("q", e.target.value.trim() || null);
                }}
                className="h-11 w-full rounded-full border border-input bg-card pr-11 pl-4 text-sm transition-shadow outline-none focus:border-accent focus:ring-4 focus:ring-accent/15"
              />
            </label>
            <div className="flex items-center gap-2">
              <label htmlFor="sort" className="sr-only">
                ترتيب حسب
              </label>
              <select
                id="sort"
                value={sort}
                onChange={(e) => setParam("sort", e.target.value === "featured" ? null : e.target.value)}
                className="h-11 flex-1 cursor-pointer rounded-full border border-input bg-card px-4 text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/15 sm:flex-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <div className="hidden items-center gap-1 rounded-full border border-border bg-card p-1 lg:flex">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="عرض بثلاثة أعمدة"
                  aria-pressed={gridCols === 3}
                  className={cn("h-9 w-9 rounded-full", gridCols === 3 && "bg-secondary")}
                  onClick={() => setGridCols(3)}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="عرض بأربعة أعمدة"
                  aria-pressed={gridCols === 4}
                  className={cn("h-9 w-9 rounded-full", gridCols === 4 && "bg-secondary")}
                  onClick={() => setGridCols(4)}
                >
                  <Grid3X3 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4">
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0" role="group" aria-label="الأقسام">
              <button type="button" className={chip(!category)} aria-pressed={!category} onClick={() => setParam("category", null)}>
                الكل <span className="opacity-60">({products.length})</span>
              </button>
              {categories.map((c) => (
                <button
                  type="button"
                  key={c.slug}
                  className={chip(category === c.slug)}
                  aria-pressed={category === c.slug}
                  onClick={() => setParam("category", c.slug)}
                >
                  {c.name} <span className="opacity-60">({c.count})</span>
                </button>
              ))}
            </div>
            <span className="hidden shrink-0 text-sm text-muted-foreground sm:block" aria-live="polite">
              {productCount(filtered.length)}
            </span>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div
            key={listKey}
            className={cn("grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3", gridCols === 4 && "lg:grid-cols-4")}
          >
            {filtered.map((product, i) => (
              <Animated key={product.id} animation="fade-up" delay={Math.min(i, 8) * 80} duration={600} className="h-full">
                <ProductCard product={product} priority={i < 2} />
              </Animated>
            ))}
          </div>
        ) : (
          <div className="animate-page-in mx-auto max-w-md space-y-4 py-16 text-center">
            <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary text-accent">
              <PackageSearch className="h-9 w-9" />
            </span>
            <h2 className="text-xl font-bold text-foreground">لا توجد منتجات مطابقة</h2>
            <p className="text-muted-foreground">
              {query ? `لم نعثر على نتائج لـ «${query}». جرّب كلمة أخرى.` : "لا توجد منتجات في هذا القسم حاليًا، ترقّبوا الجديد قريبًا!"}
            </p>
            <Button variant="outline" className="gap-2 rounded-full bg-transparent" onClick={() => {
                setSearch("");
                router.replace(pathname, { scroll: false });
              }}>
              <X className="h-4 w-4" />
              مسح عوامل التصفية
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
