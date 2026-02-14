"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative bg-card rounded-lg overflow-hidden border border-border hover:shadow-xl hover:border-accent/30 transition-all duration-500 hover:-translate-y-1">
      <Link href={`/products/${product.id}`}>
        <div className="aspect-[3/4] relative overflow-hidden bg-secondary">
          <Image
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500" />
          {product.badge && (
            <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground animate-pulse">
              {product.badge}
            </Badge>
          )}
          {/* Quick view button */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="bg-card/90 backdrop-blur-sm text-foreground px-4 py-2 rounded-full text-sm font-medium transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              عرض سريع
            </span>
          </div>
        </div>
      </Link>
      
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs text-muted-foreground mb-1 group-hover:text-accent transition-colors duration-300">{product.category}</p>
            <h3 className="font-medium text-foreground line-clamp-1">{product.name}</h3>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">{product.price} ر.س</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice} ر.س
              </span>
            )}
          </div>
          <Button 
            size="sm" 
            variant="outline" 
            className="h-8 w-8 p-0 bg-transparent group-hover:bg-accent group-hover:text-accent-foreground group-hover:border-accent transition-all duration-300 hover:scale-110"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="sr-only">أضف للسلة</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
