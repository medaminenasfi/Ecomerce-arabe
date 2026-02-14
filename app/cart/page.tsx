"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { products } from "@/lib/data";

interface CartItem {
  productId: number;
  quantity: number;
  size: string;
}

const initialCart: CartItem[] = [
  { productId: 1, quantity: 2, size: "L" },
  { productId: 3, quantity: 1, size: "M" },
  { productId: 5, quantity: 1, size: "XL" },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>(initialCart);
  const [promoCode, setPromoCode] = useState("");

  const cartProducts = cartItems.map((item) => ({
    ...item,
    product: products.find((p) => p.id === item.productId)!,
  }));

  const subtotal = cartProducts.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );
  const shipping = subtotal > 200 ? 0 : 25;
  const total = subtotal + shipping;

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.productId === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (productId: number) => {
    setCartItems((items) => items.filter((item) => item.productId !== productId));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
              سلة التسوق
            </h1>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-6">
                <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground" />
                <h2 className="text-2xl font-bold text-foreground">سلتك فارغة</h2>
                <p className="text-muted-foreground">
                  لم تضف أي منتجات إلى سلة التسوق بعد
                </p>
                <Link href="/products">
                  <Button size="lg" className="gap-2">
                    تصفح المنتجات
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                  {cartProducts.map((item) => (
                    <div
                      key={item.productId}
                      className="flex gap-4 bg-card border border-border rounded-lg p-4"
                    >
                      <div className="w-24 h-32 relative rounded-md overflow-hidden bg-secondary shrink-0">
                        <Image
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-foreground">{item.product.name}</h3>
                            <p className="text-sm text-muted-foreground">المقاس: {item.size}</p>
                          </div>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="text-muted-foreground hover:text-destructive"
                            onClick={() => removeItem(item.productId)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center">{item.quantity}</span>
                            <Button
                              variant="outline"
                              size="icon"
                              className="h-8 w-8 bg-transparent"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          <span className="font-bold text-foreground">
                            {item.product.price * item.quantity} ر.س
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-1">
                  <div className="bg-card border border-border rounded-lg p-6 space-y-6 sticky top-24">
                    <h2 className="text-xl font-bold text-foreground">ملخص الطلب</h2>
                    
                    {/* Promo Code */}
                    <div className="flex gap-2">
                      <Input
                        placeholder="كود الخصم"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1"
                      />
                      <Button variant="outline" className="bg-transparent">تطبيق</Button>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-border">
                      <div className="flex justify-between text-muted-foreground">
                        <span>المجموع الفرعي</span>
                        <span>{subtotal} ر.س</span>
                      </div>
                      <div className="flex justify-between text-muted-foreground">
                        <span>الشحن</span>
                        <span>{shipping === 0 ? "مجاني" : `${shipping} ر.س`}</span>
                      </div>
                      {shipping === 0 && (
                        <p className="text-xs text-accent">تهانينا! حصلت على شحن مجاني</p>
                      )}
                      <div className="flex justify-between text-lg font-bold text-foreground pt-3 border-t border-border">
                        <span>الإجمالي</span>
                        <span>{total} ر.س</span>
                      </div>
                    </div>

                    <Button size="lg" className="w-full">
                      إتمام الشراء
                    </Button>
                    
                    <Link href="/products" className="block">
                      <Button variant="outline" size="lg" className="w-full gap-2 bg-transparent">
                        متابعة التسوق
                        <ArrowLeft className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
