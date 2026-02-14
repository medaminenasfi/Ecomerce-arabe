"use client";

import React from "react"

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "البريد الإلكتروني",
      value: "info@matjari.com",
      link: "mailto:info@matjari.com",
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "الهاتف",
      value: "+966 50 123 4567",
      link: "tel:+966501234567",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "العنوان",
      value: "الرياض، المملكة العربية السعودية",
      link: "#",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "ساعات العمل",
      value: "السبت - الخميس: 9ص - 9م",
      link: "#",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Page Header */}
        <section className="bg-secondary py-12">
          <div className="container mx-auto px-4">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground text-center">
              تواصل معنا
            </h1>
            <p className="text-muted-foreground text-center mt-2">
              نحن هنا لمساعدتك. تواصل معنا في أي وقت
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-4">معلومات التواصل</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    يسعدنا تواصلك معنا. فريقنا متاح للرد على استفساراتك ومساعدتك في أي وقت.
                  </p>
                </div>

                <div className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-start gap-4 p-4 rounded-lg bg-card border border-border hover:border-accent transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                        {info.icon}
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">{info.title}</h3>
                        <p className="text-muted-foreground text-sm">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-card border border-border rounded-xl p-8">
                  <h2 className="text-2xl font-bold text-foreground mb-6">أرسل رسالة</h2>
                  
                  {isSubmitted ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="w-16 h-16 mx-auto rounded-full bg-accent/10 flex items-center justify-center">
                        <Send className="h-8 w-8 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-foreground">تم إرسال رسالتك!</h3>
                      <p className="text-muted-foreground">
                        شكراً لتواصلك معنا. سنرد عليك في أقرب وقت ممكن.
                      </p>
                      <Button onClick={() => setIsSubmitted(false)} variant="outline" className="bg-transparent">
                        إرسال رسالة أخرى
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="name">الاسم الكامل</Label>
                          <Input
                            id="name"
                            placeholder="أدخل اسمك"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">البريد الإلكتروني</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="أدخل بريدك الإلكتروني"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="subject">الموضوع</Label>
                        <Input
                          id="subject"
                          placeholder="موضوع الرسالة"
                          value={formData.subject}
                          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                          required
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="message">الرسالة</Label>
                        <Textarea
                          id="message"
                          placeholder="اكتب رسالتك هنا..."
                          rows={6}
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          required
                        />
                      </div>
                      
                      <Button type="submit" size="lg" className="gap-2" disabled={isSubmitting}>
                        {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
                        <Send className="h-4 w-4" />
                      </Button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
