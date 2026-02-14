import React from "react"
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Truck, RotateCcw, Shield, Headphones, Star, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Animated } from "@/components/animated";
import { products, testimonials, features } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  truck: <Truck className="h-8 w-8" />,
  refresh: <RotateCcw className="h-8 w-8" />,
  shield: <Shield className="h-8 w-8" />,
  headphones: <Headphones className="h-8 w-8" />,
};

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative min-h-[80vh] flex items-center bg-secondary overflow-hidden">
          <div className="container mx-auto px-4 py-20">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 text-center lg:text-right">
                <Animated animation="fade-right" duration={800}>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                    تسوّق أفضل الأزياء
                    <br />
                    <span className="text-accent">بأفضل الأسعار</span>
                  </h1>
                </Animated>
                <Animated animation="fade-right" delay={200} duration={800}>
                  <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                    اكتشف مجموعتنا الفريدة من الملابس العصرية والفاخرة. جودة عالية وأسعار لا تقاوم.
                  </p>
                </Animated>
                <Animated animation="fade-up" delay={400} duration={800}>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <Link href="/products">
                      <Button size="lg" className="gap-2 text-base px-8 hover:scale-105 transition-transform">
                        تصفح المنتجات
                        <ArrowLeft className="h-5 w-5" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button size="lg" variant="outline" className="text-base px-8 bg-transparent hover:scale-105 transition-transform">
                        تواصل معنا
                      </Button>
                    </Link>
                  </div>
                </Animated>
              </div>
              
              <Animated animation="zoom" delay={300} duration={1000}>
                <div className="relative">
                  <div className="aspect-[4/5] relative rounded-2xl overflow-hidden shadow-2xl hover-lift">
                    <Image
                      src="/images/hero-fashion.jpg"
                      alt="أزياء عصرية"
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      priority
                    />
                  </div>
                  {/* Decorative elements */}
                  <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-2xl animate-pulse-glow" />
                  <div className="absolute -top-6 -left-6 w-24 h-24 bg-primary/10 rounded-full blur-xl animate-float" />
                </div>
              </Animated>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 border-b border-border">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <Animated key={feature.id} animation="fade-up" delay={index * 100}>
                  <div className="text-center space-y-3 group cursor-pointer">
                    <div className="mx-auto w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-accent transition-all duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground">
                      {iconMap[feature.icon]}
                    </div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </Animated>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Animated animation="fade-up">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">منتجات مميزة</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  اكتشف أحدث وأفضل منتجاتنا المختارة بعناية لك
                </p>
              </div>
            </Animated>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <Animated key={product.id} animation="fade-up" delay={index * 100}>
                  <ProductCard product={product} />
                </Animated>
              ))}
            </div>
            
            <Animated animation="fade-up" delay={500}>
              <div className="text-center mt-12">
                <Link href="/products">
                  <Button variant="outline" size="lg" className="gap-2 bg-transparent hover:scale-105 transition-transform">
                    عرض جميع المنتجات
                    <ArrowLeft className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </Animated>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-20 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <Animated animation="fade-right">
                  <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                    لماذا تختار متجري؟
                  </h2>
                </Animated>
                <div className="space-y-6">
                  {[
                    { number: "01", title: "جودة عالية", desc: "نختار منتجاتنا بعناية لضمان أعلى معايير الجودة" },
                    { number: "02", title: "أسعار منافسة", desc: "نوفر لك أفضل الأسعار في السوق دون المساومة على الجودة" },
                    { number: "03", title: "شحن سريع", desc: "نوصل طلبك إلى باب منزلك في أسرع وقت ممكن" },
                  ].map((item, index) => (
                    <Animated key={item.number} animation="fade-right" delay={(index + 1) * 150}>
                      <div className="flex gap-4 items-start group cursor-pointer">
                        <span className="text-4xl font-bold text-accent/30 transition-colors duration-300 group-hover:text-accent">{item.number}</span>
                        <div>
                          <h3 className="font-semibold text-foreground text-lg">{item.title}</h3>
                          <p className="text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    </Animated>
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <Animated animation="fade-left" delay={200}>
                  <div className="aspect-[3/4] relative rounded-lg overflow-hidden hover-lift">
                    <Image
                      src="/images/product-1.jpg"
                      alt="منتجات متجري"
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </Animated>
                <Animated animation="fade-left" delay={400}>
                  <div className="aspect-[3/4] relative rounded-lg overflow-hidden mt-8 hover-lift">
                    <Image
                      src="/images/product-2.jpg"
                      alt="منتجات متجري"
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </Animated>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <Animated animation="fade-up">
              <div className="text-center space-y-4 mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">آراء عملائنا</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  ماذا يقول عملاؤنا عن تجربتهم معنا
                </p>
              </div>
            </Animated>
            
            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Animated key={testimonial.id} animation="fade-up" delay={index * 150}>
                  <div className="bg-card border border-border rounded-xl p-6 space-y-4 relative card-shine hover-lift cursor-pointer">
                    <Quote className="h-8 w-8 text-accent/30 absolute top-4 left-4" />
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{testimonial.text}</p>
                    <div className="flex items-center gap-3 pt-2">
                      <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center font-semibold">
                        {testimonial.avatar}
                      </div>
                      <span className="font-medium text-foreground">{testimonial.name}</span>
                    </div>
                  </div>
                </Animated>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground overflow-hidden">
          <div className="container mx-auto px-4 text-center space-y-6">
            <Animated animation="zoom">
              <h2 className="text-3xl md:text-4xl font-bold">جاهز للتسوق؟</h2>
            </Animated>
            <Animated animation="fade-up" delay={200}>
              <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg">
                انضم إلى آلاف العملاء السعداء واكتشف مجموعتنا المميزة من الأزياء العصرية
              </p>
            </Animated>
            <Animated animation="fade-up" delay={400}>
              <Link href="/products">
                <Button size="lg" variant="secondary" className="gap-2 text-base px-8 mt-4 hover:scale-105 transition-transform">
                  اطلب الآن
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>
            </Animated>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
