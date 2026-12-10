"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Eye } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/components/cart-provider";
import { categoryNames, type Product } from "@/lib/data";
import { discountPercent, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

const DEFAULT_SIZE = "M";

export function ProductCard({ product, priority }: ProductCardProps) {
  const { dispatch } = useCart();
  const router = useRouter();
  const discount = discountPercent(product.price, product.originalPrice);

  const addToCart = () => {
    dispatch({ type: "add", productId: product.id, size: DEFAULT_SIZE });
    toast.success("أُضيف إلى السلة", {
      description: `${product.name} — المقاس ${DEFAULT_SIZE}`,
      action: { label: "عرض السلة", onClick: () => router.push("/cart") },
    });
  };

  return (
    <article className="group card-shine relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-[0_24px_48px_-20px_rgb(0_0_0/0.25)]">
      <Link href={`/products/${product.id}`} className="relative block aspect-[3/4] overflow-hidden bg-secondary" aria-label={product.name}>
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
          className="object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/40 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        <div className="absolute top-2.5 right-2.5 flex flex-col items-start gap-1.5 sm:top-3 sm:right-3">
          {product.badge && <Badge className="bg-accent text-accent-foreground shadow-sm">{product.badge}</Badge>}
          {discount > 0 && (
            <Badge variant="secondary" dir="ltr" className="bg-background/90 text-foreground shadow-sm">
              −{discount}%
            </Badge>
          )}
        </div>

        {/* Quick view (hover-capable devices only) */}
        <span className="pointer-events-none absolute inset-x-0 bottom-4 hidden justify-center [@media(hover:hover)]:flex">
          <span className="flex translate-y-4 items-center gap-1.5 rounded-full bg-card/90 px-4 py-2 text-sm font-medium text-foreground opacity-0 shadow-lg backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <Eye className="h-4 w-4" />
            عرض سريع
          </span>
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-3 sm:p-4">
        <p className="text-xs text-muted-foreground transition-colors duration-300 group-hover:text-accent">
          {categoryNames[product.category]}
        </p>
        <h3 className="line-clamp-1 text-sm font-semibold text-foreground sm:text-base">
          <Link href={`/products/${product.id}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>

        <div className="mt-auto flex items-end justify-between gap-2 pt-1">
          <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
            <span className="font-bold text-foreground">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through sm:text-sm">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          <button
            type="button"
            onClick={addToCart}
            aria-label={`أضف ${product.name} إلى السلة`}
            className={cn(
              "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border text-foreground transition-all duration-300",
              "hover:scale-110 hover:border-accent hover:bg-accent hover:text-accent-foreground active:scale-95",
              "group-hover:border-accent/60",
            )}
          >
            <ShoppingBag className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
