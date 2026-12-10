"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Minus, Plus, ShoppingBag, Heart, Truck, RotateCcw, Shield, Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/product-card";
import { Animated } from "@/components/animated";
import { useCart } from "@/components/cart-provider";
import { categoryNames, sizes, type Product } from "@/lib/data";
import { MAX_QUANTITY } from "@/lib/cart";
import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const router = useRouter();
  const { dispatch } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });
  const discount = discountPercent(product.price, product.originalPrice);

  const addToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      toast.error("يرجى اختيار المقاس أولًا");
      return;
    }
    dispatch({ type: "add", productId: product.id, size: selectedSize, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
    toast.success("أُضيف إلى السلة", {
      description: `${product.name} — المقاس ${selectedSize} × ${quantity}`,
      action: { label: "عرض السلة", onClick: () => router.push("/cart") },
    });
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="container py-4">
        <nav aria-label="مسار التنقل" className="flex min-w-0 items-center gap-1.5 text-sm text-muted-foreground">
          <Link href="/" className="shrink-0 transition-colors hover:text-foreground">
            الرئيسية
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
          <Link href="/products" className="shrink-0 transition-colors hover:text-foreground">
            المنتجات
          </Link>
          <ChevronLeft className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate text-foreground">{product.name}</span>
        </nav>
      </div>

      <section className="pb-12 sm:pb-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            {/* Image with hover zoom */}
            <Animated animation="zoom" duration={800}>
              <div
                className="relative mx-auto aspect-[3/4] w-full max-w-lg cursor-zoom-in overflow-hidden rounded-3xl bg-secondary lg:sticky lg:top-24 lg:max-w-none"
                onMouseEnter={() => setZoom((z) => ({ ...z, active: true }))}
                onMouseLeave={() => setZoom({ active: false, x: 50, y: 50 })}
                onMouseMove={(e) => {
                  const r = e.currentTarget.getBoundingClientRect();
                  setZoom({ active: true, x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
                }}
              >
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 ease-out"
                  style={{ transform: zoom.active ? "scale(1.6)" : "scale(1)", transformOrigin: `${zoom.x}% ${zoom.y}%` }}
                />
                <div className="absolute top-4 right-4 flex flex-col items-start gap-2">
                  {product.badge && <Badge className="bg-accent text-accent-foreground">{product.badge}</Badge>}
                </div>
              </div>
            </Animated>

            {/* Info */}
            <div className="space-y-6">
              <Animated animation="fade-up" delay={100}>
                <Link
                  href={`/products?category=${product.category}`}
                  className="text-sm font-medium text-accent hover:underline"
                >
                  {categoryNames[product.category]}
                </Link>
                <h1 className="mt-2 text-3xl font-extrabold text-foreground sm:text-4xl">{product.name}</h1>
              </Animated>

              <Animated animation="fade-up" delay={180}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-3xl font-extrabold text-foreground">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-muted-foreground line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                  {discount > 0 && (
                    <Badge variant="secondary" className="bg-accent/10 text-accent">
                      وفّر {discount}%
                    </Badge>
                  )}
                </div>
                <p className="mt-4 text-muted-foreground">{product.description}</p>
              </Animated>

              {/* Size */}
              <Animated animation="fade-up" delay={260}>
                <fieldset className="space-y-3">
                  <legend className="mb-3 flex w-full items-center justify-between font-semibold text-foreground">
                    <span>اختر المقاس</span>
                    {selectedSize && <span className="text-sm font-normal text-muted-foreground">المقاس المختار: {selectedSize}</span>}
                  </legend>
                  <div className={cn("flex flex-wrap gap-2 rounded-2xl", sizeError && "animate-shake")} dir="ltr">
                    {sizes.map((size) => {
                      const active = selectedSize === size;
                      return (
                        <button
                          type="button"
                          key={size}
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedSize(size);
                            setSizeError(false);
                          }}
                          className={cn(
                            "h-12 min-w-12 rounded-xl border px-3 text-sm font-semibold transition-all duration-300 active:scale-95",
                            active
                              ? "scale-105 border-primary bg-primary text-primary-foreground shadow-md"
                              : "border-border bg-card hover:border-accent hover:text-accent",
                            sizeError && !active && "border-destructive/60",
                          )}
                        >
                          {size}
                        </button>
                      );
                    })}
                  </div>
                  {sizeError && <p className="text-sm text-destructive">يرجى اختيار المقاس قبل الإضافة إلى السلة.</p>}
                </fieldset>
              </Animated>

              {/* Quantity */}
              <Animated animation="fade-up" delay={320}>
                <p className="mb-3 font-semibold text-foreground">الكمية</p>
                <div className="inline-flex items-center gap-1 rounded-full border border-border bg-card p-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label="إنقاص الكمية"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-10 text-center text-lg font-semibold tabular-nums" aria-live="polite">
                    {quantity}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    aria-label="زيادة الكمية"
                    disabled={quantity >= MAX_QUANTITY}
                    onClick={() => setQuantity((q) => Math.min(MAX_QUANTITY, q + 1))}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </Animated>

              {/* Actions */}
              <Animated animation="fade-up" delay={380}>
                <div className="flex gap-3 pt-2">
                  <Button
                    size="lg"
                    onClick={addToCart}
                    className={cn(
                      "h-13 flex-1 gap-2 rounded-full text-base transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl",
                      added && "bg-green-700 hover:bg-green-700",
                    )}
                  >
                    {added ? <Check className="animate-pop-in h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                    {added ? "تمت الإضافة" : "أضف إلى السلة"}
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    aria-label={liked ? "إزالة من المفضلة" : "أضف إلى المفضلة"}
                    aria-pressed={liked}
                    onClick={() => {
                      setLiked((v) => !v);
                      toast(liked ? "أُزيل من المفضلة" : "أُضيف إلى المفضلة");
                    }}
                    className="h-13 w-13 rounded-full bg-transparent p-0"
                  >
                    <Heart className={cn("h-5 w-5 transition-all duration-300", liked && "animate-bump fill-red-500 text-red-500")} />
                  </Button>
                </div>
              </Animated>

              {/* Perks */}
              <Animated animation="fade-up" delay={440}>
                <div className="grid grid-cols-3 gap-3 border-t border-border pt-6">
                  {[
                    { icon: Truck, label: "شحن مجاني فوق 200 ريال" },
                    { icon: RotateCcw, label: "إرجاع خلال 14 يومًا" },
                    { icon: Shield, label: "ضمان الجودة" },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="group space-y-2 rounded-2xl bg-secondary/60 p-3 text-center transition-colors hover:bg-secondary">
                      <Icon className="mx-auto h-6 w-6 text-accent transition-transform duration-300 group-hover:scale-110" />
                      <p className="text-xs text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
              </Animated>
            </div>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="bg-secondary py-14 sm:py-16">
          <div className="container">
            <Animated animation="fade-up">
              <h2 className="mb-8 text-2xl font-extrabold text-foreground sm:text-3xl">منتجات ذات صلة</h2>
            </Animated>
            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {related.map((p, i) => (
                <Animated key={p.id} animation="fade-up" delay={i * 100} className="h-full">
                  <ProductCard product={p} />
                </Animated>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
