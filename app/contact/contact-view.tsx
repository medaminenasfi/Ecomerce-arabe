"use client";

import type React from "react";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Animated } from "@/components/animated";

const contactInfo = [
  { icon: Mail, title: "البريد الإلكتروني", value: "info@matjari.com", link: "mailto:info@matjari.com", ltr: true },
  { icon: Phone, title: "الهاتف", value: "+966 50 123 4567", link: "tel:+966501234567", ltr: true },
  { icon: MapPin, title: "العنوان", value: "الرياض، المملكة العربية السعودية" },
  { icon: Clock, title: "ساعات العمل", value: "السبت – الخميس: 9 صباحًا – 9 مساءً" },
];

const empty = { name: "", email: "", subject: "", message: "" };

export function ContactView() {
  const [formData, setFormData] = useState(empty);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const update = (key: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((d) => ({ ...d, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulated submission — wire this to an API route or email service.
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData(empty);
  };

  return (
    <section className="py-12 sm:py-16">
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-12">
          {/* Info */}
          <div className="space-y-6">
            <Animated animation="fade-up">
              <h2 className="mb-3 text-2xl font-extrabold text-foreground">معلومات التواصل</h2>
              <p className="text-muted-foreground">يسعدنا تواصلك معنا. فريقنا جاهز للرد على استفساراتك ومساعدتك في أي وقت.</p>
            </Animated>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                const body = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-secondary text-accent transition-all duration-500 group-hover:rotate-6 group-hover:bg-accent group-hover:text-accent-foreground">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-foreground">{info.title}</span>
                      <span dir={info.ltr ? "ltr" : undefined} className="block text-sm break-words text-muted-foreground">
                        {info.value}
                      </span>
                    </span>
                  </>
                );
                const cls =
                  "group flex h-full items-center gap-4 rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-md";
                return (
                  <Animated as="li" key={info.title} animation="fade-up" delay={index * 90}>
                    {info.link ? (
                      <a href={info.link} className={cls}>
                        {body}
                      </a>
                    ) : (
                      <div className={cls}>{body}</div>
                    )}
                  </Animated>
                );
              })}
            </ul>
          </div>

          {/* Form */}
          <Animated animation="fade-up" delay={150} className="lg:col-span-2">
            <div className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
              <h2 className="mb-6 text-2xl font-extrabold text-foreground">أرسل رسالة</h2>

              {isSubmitted ? (
                <div className="animate-page-in space-y-4 py-12 text-center" role="status">
                  <span className="animate-pop-in mx-auto grid h-20 w-20 place-items-center rounded-full bg-green-100 text-green-700">
                    <CheckCircle2 className="h-10 w-10" />
                  </span>
                  <h3 className="text-xl font-extrabold text-foreground">تم إرسال رسالتك!</h3>
                  <p className="text-muted-foreground">شكرًا لتواصلك معنا، سنرد عليك في أقرب وقت ممكن.</p>
                  <Button onClick={() => setIsSubmitted(false)} variant="outline" className="rounded-full bg-transparent">
                    إرسال رسالة أخرى
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">الاسم الكامل</Label>
                      <Input id="name" autoComplete="name" placeholder="أدخل اسمك" value={formData.name} onChange={update("name")} required className="h-11" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">البريد الإلكتروني</Label>
                      <Input
                        id="email"
                        type="email"
                        dir="ltr"
                        autoComplete="email"
                        placeholder="name@example.com"
                        value={formData.email}
                        onChange={update("email")}
                        required
                        className="h-11 text-right placeholder:text-right"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">الموضوع</Label>
                    <Input id="subject" placeholder="موضوع الرسالة" value={formData.subject} onChange={update("subject")} required className="h-11" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">الرسالة</Label>
                    <Textarea id="message" placeholder="اكتب رسالتك هنا…" rows={6} value={formData.message} onChange={update("message")} required />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="group h-12 w-full gap-2 rounded-full px-8 text-base transition-all hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        جارٍ الإرسال…
                      </>
                    ) : (
                      <>
                        إرسال الرسالة
                        <Send className="h-4 w-4 -scale-x-100 transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-0.5" />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>
          </Animated>
        </div>
      </div>
    </section>
  );
}
