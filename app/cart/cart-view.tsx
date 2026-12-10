"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, Tag, Truck, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Animated } from "@/components/animated";
import { useCart } from "@/components/cart-provider";
import { getProduct, categoryNames } from "@/lib/data";
import { computeTotals, normalizePromo, PROMO_CODES, MAX_QUANTITY, FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { formatPrice, itemCount } from "@/lib/format";
import { cn } from "@/lib/utils";

const priceOf = (id: number) => getProduct(id)?.price;

export function CartView() {
  const { items, count, hydrated, dispatch } = useCart();
  const [promoInput, setPromoInput] = useState("");
  const [promo, setPromo] = useState<string | undefined>();
  const [removing, setRemoving] = useState<string | null>(null);

  const lines = items
    .map((item) => ({ ...item, product: getProduct(item.productId) }))
    .filter((l): l is typeof l & { product: NonNullable<typeof l.product> } => Boolean(l.product));
  const totals = computeTotals(items, priceOf, promo);
  const shippingProgress = Math.min(100, ((FREE_SHIPPING_THRESHOLD - totals.remainingForFreeShipping) / FREE_SHIPPING_THRESHOLD) * 100);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = normalizePromo(promoInput);
    if (!code) return;
    if (PROMO_CODES[code]) {
      setPromo(code);
      toast.success(`تم تطبيق كود الخصم ${code}`);
    } else {
      toast.error("كود الخصم غير صالح");
    }
  };

  const remove = (productId: number, size: string) => {
    const key = `${productId}-${size}`;
    setRemoving(key);
    setTimeout(() => {
      dispatch({ type: "remove", productId, size });
      setRemoving(null);
      toast("أُزيل المنتج من السلة");
    }, 300);
  };

  if (!hydrated) {
    return (
      <section className="container py-12">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {[0, 1].map((i) => (
              <div key={i} className="h-36 animate-pulse rounded-2xl bg-secondary" />
            ))}
          </div>
          <div className="h-80 animate-pulse rounded-2xl bg-secondary" />
        </div>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="container py-16 sm:py-20">
        <div className="animate-page-in mx-auto max-w-md space-y-6 text-center">
          <span className="animate-float mx-auto grid h-24 w-24 place-items-center rounded-full bg-secondary text-accent">
            <ShoppingBag className="h-11 w-11" />
          </span>
          <h2 className="text-2xl font-extrabold text-foreground">سلتك فارغة</h2>
          <p className="text-muted-foreground">لم تُضِف أي منتجات إلى سلة التسوق بعد.</p>
          <Button asChild size="lg" className="group gap-2 rounded-full px-8">
            <Link href="/products">
              تصفّح المنتجات
              <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Link>
          </Button>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 sm:py-12">
      <div className="container">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Items */}
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <p className="text-muted-foreground">
                لديك <strong className="text-foreground">{itemCount(count)}</strong> في السلة
              </p>
              <button
                type="button"
                onClick={() => dispatch({ type: "clear" })}
                className="text-sm text-muted-foreground transition-colors hover:text-destructive"
              >
                إفراغ السلة
              </button>
            </div>

            {lines.map((line, i) => {
              const key = `${line.productId}-${line.size}`;
              return (
                <Animated key={key} animation="fade-up" delay={i * 80}>
                  <div
                    className={cn(
                      "flex gap-3 rounded-2xl border border-border bg-card p-3 transition-all duration-300 hover:shadow-md sm:gap-4 sm:p-4",
                      removing === key && "translate-x-8 scale-95 opacity-0",
                    )}
                  >
                    <Link
                      href={`/products/${line.product.id}`}
                      className="relative h-28 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary sm:h-32 sm:w-24"
                    >
                      <Image src={line.product.image} alt={line.product.name} fill sizes="96px" className="object-cover transition-transform duration-500 hover:scale-110" />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-xs text-muted-foreground">{categoryNames[line.product.category]}</p>
                          <h3 className="truncate font-semibold text-foreground">
                            <Link href={`/products/${line.product.id}`} className="hover:text-accent">
                              {line.product.name}
                            </Link>
                          </h3>
                          <p className="text-sm text-muted-foreground">المقاس: {line.size}</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`إزالة ${line.product.name}`}
                          className="shrink-0 rounded-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                          onClick={() => remove(line.productId, line.size)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-1 rounded-full border border-border p-0.5">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="إنقاص الكمية"
                            className="h-8 w-8 rounded-full"
                            onClick={() =>
                              line.quantity <= 1
                                ? remove(line.productId, line.size)
                                : dispatch({ type: "setQuantity", productId: line.productId, size: line.size, quantity: line.quantity - 1 })
                            }
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-7 text-center text-sm font-semibold tabular-nums">{line.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="زيادة الكمية"
                            disabled={line.quantity >= MAX_QUANTITY}
                            className="h-8 w-8 rounded-full"
                            onClick={() =>
                              dispatch({ type: "setQuantity", productId: line.productId, size: line.size, quantity: line.quantity + 1 })
                            }
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                        <span className="font-bold text-foreground">{formatPrice(line.product.price * line.quantity)}</span>
                      </div>
                    </div>
                  </div>
                </Animated>
              );
            })}
          </div>

          {/* Summary */}
          <Animated animation="fade-up" delay={150} className="lg:sticky lg:top-24 lg:self-start">
            <aside className="space-y-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
              <h2 className="text-xl font-extrabold text-foreground">ملخص الطلب</h2>

              {/* Free shipping progress */}
              <div className="space-y-2 rounded-xl bg-secondary/70 p-4">
                <p className="flex items-center gap-2 text-sm text-foreground">
                  <Truck className="h-4 w-4 text-accent" />
                  {totals.remainingForFreeShipping > 0 ? (
                    <>
                      أضف <strong>{formatPrice(totals.remainingForFreeShipping)}</strong> لتحصل على شحن مجاني
                    </>
                  ) : (
                    "تهانينا! حصلت على شحن مجاني 🎉"
                  )}
                </p>
                <div className="h-2 overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full rounded-full bg-accent transition-all duration-700 ease-out"
                    style={{ width: `${shippingProgress}%` }}
                  />
                </div>
              </div>

              {/* Promo */}
              <form onSubmit={applyPromo} className="flex gap-2">
                <label htmlFor="promo" className="sr-only">
                  كود الخصم
                </label>
                <div className="relative flex-1">
                  <Tag className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="promo"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="كود الخصم"
                    className="h-10 w-full rounded-full border border-input bg-background pr-9 pl-3 text-sm outline-none focus:border-accent focus:ring-4 focus:ring-accent/15"
                  />
                </div>
                <Button type="submit" variant="outline" className="rounded-full bg-transparent">
                  تطبيق
                </Button>
              </form>
              <p className="-mt-4 text-xs text-muted-foreground">
                جرّب الكود <code dir="ltr" className="font-bold text-accent">WELCOME10</code> لخصم 10%.
              </p>

              <dl className="space-y-3 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted-foreground">
                  <dt>المجموع الفرعي</dt>
                  <dd>{formatPrice(totals.subtotal)}</dd>
                </div>
                {totals.discount > 0 && (
                  <div className="animate-page-in flex justify-between text-green-700">
                    <dt>الخصم ({promo})</dt>
                    <dd dir="ltr">−{formatPrice(totals.discount)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <dt>الشحن</dt>
                  <dd>{totals.shipping === 0 ? "مجاني" : formatPrice(totals.shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-border pt-3 text-lg font-extrabold text-foreground">
                  <dt>الإجمالي</dt>
                  <dd>{formatPrice(totals.total)}</dd>
                </div>
              </dl>

              <Button
                size="lg"
                className="h-12 w-full gap-2 rounded-full text-base transition-all hover:-translate-y-0.5 hover:shadow-xl"
                onClick={() => toast.info("هذه نسخة تجريبية — الدفع غير مفعّل حاليًا.")}
              >
                <Lock className="h-4 w-4" />
                إتمام الشراء
              </Button>
              <Button asChild variant="outline" size="lg" className="group w-full gap-2 rounded-full bg-transparent">
                <Link href="/products">
                  متابعة التسوّق
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Link>
              </Button>
            </aside>
          </Animated>
        </div>
      </div>
    </section>
  );
}
