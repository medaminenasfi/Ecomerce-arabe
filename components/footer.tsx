import Link from "next/link";
import { Instagram, Twitter, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">متجري</h3>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              متجرك المفضل للأزياء العصرية والملابس الفاخرة بأسعار مناسبة.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="hover:text-accent transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="hover:text-accent transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h4 className="font-semibold">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/" className="hover:text-primary-foreground transition-colors">الرئيسية</Link></li>
              <li><Link href="/products" className="hover:text-primary-foreground transition-colors">المنتجات</Link></li>
              <li><Link href="/contact" className="hover:text-primary-foreground transition-colors">تواصل معنا</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h4 className="font-semibold">الأقسام</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/products?category=men" className="hover:text-primary-foreground transition-colors">رجالي</Link></li>
              <li><Link href="/products?category=women" className="hover:text-primary-foreground transition-colors">نسائي</Link></li>
              <li><Link href="/products?category=kids" className="hover:text-primary-foreground transition-colors">أطفال</Link></li>
              <li><Link href="/products?category=accessories" className="hover:text-primary-foreground transition-colors">إكسسوارات</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold">تواصل معنا</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>البريد: info@matjari.com</li>
              <li>الهاتف: +966 50 123 4567</li>
              <li>الموقع: الرياض، السعودية</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© 2026 متجري. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
