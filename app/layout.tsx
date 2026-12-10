import type React from "react";
import type { Metadata, Viewport } from "next";
import { Tajawal, Noto_Sans_Arabic } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import { CartProvider } from "@/components/cart-provider";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "متجري | تسوّق أفضل الأزياء بأفضل الأسعار",
    template: "%s | متجري",
  },
  description: "متجر إلكتروني عربي للأزياء والملابس العصرية — تسوّق أفضل المنتجات بأفضل الأسعار.",
  authors: [{ name: "MA.dev", url: "https://mohamedamine-dev.onrender.com" }],
  creator: "MA.dev",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2b2620",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.variable} ${notoSansArabic.variable} font-sans antialiased`}>
        <CartProvider>{children}</CartProvider>
        <Toaster
          dir="rtl"
          position="top-center"
          richColors
          closeButton
          toastOptions={{ style: { fontFamily: "var(--font-tajawal)" } }}
        />
        <Analytics />
      </body>
    </html>
  );
}
