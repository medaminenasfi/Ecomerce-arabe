import type React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Truck, RotateCcw, Shield, Headphones, Star, Quote, Sparkles, BadgeCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { Animated } from "@/components/animated";
import { CountUp } from "@/components/count-up";
import { products, testimonials, features } from "@/lib/data";

const iconMap: Record<string, React.ReactNode> = {
  truck: <Truck className="h-7 w-7" />,
  refresh: <RotateCcw className="h-7 w-7" />,
  shield: <Shield className="h-7 w-7" />,
  headphones: <Headphones className="h-7 w-7" />,
};

const marqueeWords = ["أزياء رجالية", "تشكيلة نسائية", "خامات طبيعية", "قصّات عصرية", "شحن سريع", "جودة مضمونة"];

const reasons = [
  { number: "01", title: "جودة عالية", desc: "نختار منتجاتنا بعناية لضمان أعلى معايير الجودة." },
  { number: "02", title: "أسعار منافسة", desc: "نوفّر لك أفضل الأسعار في السوق دون المساومة على الجودة." },
  { number: "03", title: "شحن سريع", desc: "نوصل طلبك إلى باب منزلك في أسرع وقت ممكن." },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-secondary">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="animate-blob absolute -top-32 -right-24 h-80 w-80 rounded-full bg-accent/20 blur-3xl sm:h-[28rem] sm:w-[28rem]" />
            <div className="animate-blob absolute -bottom-40 -left-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl [animation-delay:-7s] sm:h-[26rem] sm:w-[26rem]" />
          </div>

          <div className="container relative py-14 sm:py-20 lg:py-24">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-6 text-center sm:space-y-8 lg:text-right">
                <Animated animation="fade-down" duration={700}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-background/70 px-4 py-1.5 text-sm font-medium text-accent backdrop-blur">
                    <Sparkles className="h-4 w-4" />
                    تشكيلة الموسم الجديد وصلت
                  </span>
                </Animated>
                <Animated animation="blur-up" delay={100} duration={900}>
                  <h1 className="text-4xl leading-[1.25] font-extrabold text-foreground sm:text-5xl lg:text-6xl xl:text-7xl">
                    تسوّق أفضل الأزياء
                    <br />
                    <span className="text-gradient">بأفضل الأسعار</span>
                  </h1>
                </Animated>
                <Animated animation="fade-up" delay={250} duration={800}>
                  <p className="mx-auto max-w-lg text-base text-muted-foreground sm:text-lg lg:mx-0">
                    اكتشف مجموعتنا الفريدة من الملابس العصرية والفاخرة؛ جودة عالية وأسعار لا تُقاوَم.
                  </p>
                </Animated>
                <Animated animation="fade-up" delay={400} duration={800}>
                  <div className="flex flex-col justify-center gap-3 sm:flex-row sm:gap-4 lg:justify-start">
                    <Button asChild size="lg" className="group h-12 gap-2 rounded-full px-8 text-base shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl">
                      <Link href="/products">
                        تصفّح المنتجات
                        <ArrowLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-1" />
                      </Link>
                    </Button>
                    <Button asChild size="lg" variant="outline" className="h-12 rounded-full bg-transparent px-8 text-base transition-all hover:-translate-y-0.5">
                      <Link href="/contact">تواصل معنا</Link>
                    </Button>
                  </div>
                </Animated>

                {/* Stats */}
                <Animated animation="fade-up" delay={550} duration={800}>
                  <dl className="mx-auto grid max-w-md grid-cols-3 gap-4 border-t border-border/70 pt-6 lg:mx-0 [&>div]:flex [&>div]:flex-col-reverse [&>div]:gap-1">
                    <div>
                      <dt className="text-xs text-muted-foreground sm:text-sm">عميل سعيد</dt>
                      <dd className="text-2xl font-extrabold text-foreground sm:text-3xl">
                        <CountUp to={12000} suffix="+" />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground sm:text-sm">منتج مميّز</dt>
                      <dd className="text-2xl font-extrabold text-foreground sm:text-3xl">
                        <CountUp to={350} suffix="+" />
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-muted-foreground sm:text-sm">تقييم العملاء</dt>
                      <dd className="text-2xl font-extrabold text-foreground sm:text-3xl">4.9</dd>
                    </div>
                  </dl>
                </Animated>
              </div>

              <Animated animation="zoom" delay={250} duration={1100}>
                <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
                  <div className="hover-lift relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl">
                    <Image
                      src="/images/hero-fashion.jpg"
                      alt="عارضة ترتدي أزياء عصرية من متجري"
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 45vw"
                      className="object-cover transition-transform duration-[1500ms] hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </div>

                  {/* Floating cards */}
                  <div className="animate-float absolute -right-3 bottom-8 flex items-center gap-3 rounded-2xl border border-border bg-background/90 p-3 shadow-xl backdrop-blur sm:-right-8 sm:p-4">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-accent-foreground">
                      <BadgeCheck className="h-5 w-5" />
                    </span>
                    <div className="text-right">
                      <p className="text-sm leading-tight font-bold text-foreground">جودة مضمونة</p>
                      <p className="text-xs leading-tight text-muted-foreground">خامات طبيعية 100%</p>
                    </div>
                  </div>
                  <div className="animate-float absolute top-8 -left-3 rounded-2xl border border-border bg-background/90 px-4 py-3 shadow-xl backdrop-blur [animation-delay:-2.5s] sm:-left-8">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="mt-1 text-xs font-medium text-foreground">+2,000 تقييم</p>
                  </div>
                  <div aria-hidden className="animate-spin-slow absolute -bottom-10 -left-10 -z-10 hidden h-40 w-40 rounded-full border-2 border-dashed border-accent/30 sm:block" />
                </div>
              </Animated>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <div className="overflow-hidden border-y border-border bg-primary py-4 text-primary-foreground" aria-hidden>
          <div className="marquee-mask">
            <div className="animate-marquee flex w-max gap-10">
              {[...marqueeWords, ...marqueeWords, ...marqueeWords, ...marqueeWords].map((w, i) => (
                <span key={i} className="flex items-center gap-10 text-lg font-bold whitespace-nowrap sm:text-xl">
                  {w}
                  <Sparkles className="h-4 w-4 text-accent" />
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Features */}
        <section className="py-14 sm:py-16">
          <div className="container">
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Animated key={feature.id} animation="fade-up" delay={index * 100}>
                  <div className="group h-full rounded-2xl border border-border bg-card p-5 text-center transition-all duration-500 hover:-translate-y-1 hover:border-accent/40 hover:shadow-lg sm:p-6">
                    <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-secondary text-accent transition-all duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground sm:h-16 sm:w-16">
                      {iconMap[feature.icon]}
                    </div>
                    <h3 className="text-sm font-bold text-foreground sm:text-base">{feature.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{feature.description}</p>
                  </div>
                </Animated>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="pb-16 sm:pb-20">
          <div className="container">
            <Animated animation="fade-up">
              <div className="mb-10 flex flex-col items-center justify-between gap-4 text-center sm:mb-12 sm:flex-row sm:items-end sm:text-right">
                <div className="space-y-3">
                  <span className="text-sm font-bold text-accent">مختارات الموسم</span>
                  <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">منتجات مميّزة</h2>
                  <p className="max-w-xl text-muted-foreground">اكتشف أحدث منتجاتنا وأفضلها، المختارة لك بعناية.</p>
                </div>
                <Link href="/products" className="link-underline group hidden items-center gap-2 font-medium text-foreground sm:inline-flex">
                  عرض الكل
                  <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
                </Link>
              </div>
            </Animated>

            <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
              {featuredProducts.map((product, index) => (
                <Animated key={product.id} animation="fade-up" delay={index * 120} className="h-full">
                  <ProductCard product={product} />
                </Animated>
              ))}
            </div>

            <Animated animation="fade-up" delay={300}>
              <div className="mt-10 text-center sm:hidden">
                <Button asChild variant="outline" size="lg" className="gap-2 rounded-full bg-transparent">
                  <Link href="/products">
                    عرض جميع المنتجات
                    <ArrowLeft className="h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </Animated>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="overflow-hidden bg-secondary py-16 sm:py-20">
          <div className="container">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="space-y-8">
                <Animated animation="fade-left">
                  <span className="text-sm font-bold text-accent">لماذا نحن؟</span>
                  <h2 className="mt-3 text-3xl font-extrabold text-foreground md:text-4xl">لماذا تختار متجري؟</h2>
                </Animated>
                <ol className="space-y-4">
                  {reasons.map((item, index) => (
                    <Animated as="li" key={item.number} animation="fade-left" delay={(index + 1) * 150}>
                      <div className="group flex items-start gap-4 rounded-2xl border border-transparent p-4 transition-all duration-500 hover:border-border hover:bg-background hover:shadow-md sm:gap-5">
                        <span className="text-4xl font-extrabold text-accent/30 tabular-nums transition-all duration-500 group-hover:scale-110 group-hover:text-accent">
                          {item.number}
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                          <p className="text-muted-foreground">{item.desc}</p>
                        </div>
                      </div>
                    </Animated>
                  ))}
                </ol>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Animated animation="fade-up" delay={200}>
                  <div className="hover-lift relative aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src="/images/product-1.jpg" alt="بليزر كتان من متجري" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                </Animated>
                <Animated animation="fade-up" delay={400}>
                  <div className="hover-lift relative mt-10 aspect-[3/4] overflow-hidden rounded-2xl">
                    <Image src="/images/product-2.jpg" alt="فستان قطني من متجري" fill sizes="(max-width: 1024px) 45vw, 22vw" className="object-cover transition-transform duration-700 hover:scale-105" />
                  </div>
                </Animated>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 sm:py-20">
          <div className="container">
            <Animated animation="fade-up">
              <div className="mb-10 space-y-3 text-center sm:mb-12">
                <span className="text-sm font-bold text-accent">آراء حقيقية</span>
                <h2 className="text-3xl font-extrabold text-foreground md:text-4xl">آراء عملائنا</h2>
                <p className="mx-auto max-w-2xl text-muted-foreground">ماذا يقول عملاؤنا عن تجربتهم معنا</p>
              </div>
            </Animated>

            <div className="grid gap-5 sm:gap-6 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <Animated key={testimonial.id} animation="fade-up" delay={index * 150} className="h-full">
                  <figure className="card-shine hover-lift relative flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6">
                    <Quote className="absolute top-5 left-5 h-9 w-9 text-accent/20" />
                    <div className="flex gap-1" aria-label={`${testimonial.rating} من 5 نجوم`}>
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <blockquote className="flex-1 text-muted-foreground">
                      <p>{testimonial.text}</p>
                    </blockquote>
                    <figcaption className="flex items-center gap-3 border-t border-border pt-4">
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-accent font-bold text-accent-foreground">
                        {testimonial.avatar}
                      </span>
                      <span className="font-semibold text-foreground">{testimonial.name}</span>
                    </figcaption>
                  </figure>
                </Animated>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container pb-16 sm:pb-20">
          <Animated animation="zoom" duration={900}>
            <div className="relative overflow-hidden rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12 sm:py-20">
              <div aria-hidden className="bg-dots absolute inset-0" />
              <div aria-hidden className="animate-pulse-glow absolute -top-20 -right-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
              <div aria-hidden className="animate-pulse-glow absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-accent/20 blur-3xl [animation-delay:-2s]" />
              <div className="relative space-y-6">
                <h2 className="text-3xl font-extrabold md:text-5xl">جاهز للتسوّق؟</h2>
                <p className="mx-auto max-w-2xl text-base text-primary-foreground/80 sm:text-lg">
                  انضم إلى آلاف العملاء السعداء، واكتشف مجموعتنا المميّزة من الأزياء العصرية.
                </p>
                <Button asChild size="lg" variant="secondary" className="group h-12 gap-2 rounded-full px-8 text-base transition-all hover:-translate-y-0.5 hover:shadow-xl">
                  <Link href="/products">
                    اطلب الآن
                    <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                  </Link>
                </Button>
              </div>
            </div>
          </Animated>
        </section>
      </main>

      <Footer />
    </div>
  );
}
