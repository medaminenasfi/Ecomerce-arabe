export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  badge?: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  avatar: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "بليزر كتان فاخر",
    price: 349,
    originalPrice: 450,
    image: "/images/product-1.jpg",
    category: "رجالي",
    badge: "خصم",
    description: "بليزر أنيق من الكتان الطبيعي، مناسب للمناسبات الرسمية وغير الرسمية"
  },
  {
    id: 2,
    name: "فستان قطني أنيق",
    price: 279,
    image: "/images/product-2.jpg",
    category: "نسائي",
    badge: "جديد",
    description: "فستان صيفي مريح من القطن الطبيعي بتصميم عصري"
  },
  {
    id: 3,
    name: "قميص كاجوال أسود",
    price: 149,
    image: "/images/product-3.jpg",
    category: "رجالي",
    description: "قميص كاجوال عصري يناسب جميع المناسبات"
  },
  {
    id: 4,
    name: "بنطلون كتان أبيض",
    price: 199,
    originalPrice: 249,
    image: "/images/product-4.jpg",
    category: "رجالي",
    badge: "الأكثر مبيعاً",
    description: "بنطلون كتان مريح بقصة عصرية"
  },
  {
    id: 5,
    name: "سترة صوف زيتية",
    price: 329,
    image: "/images/product-5.jpg",
    category: "نسائي",
    description: "سترة صوف دافئة بلون زيتي جذاب"
  },
  {
    id: 6,
    name: "معطف صوف كحلي",
    price: 549,
    originalPrice: 699,
    image: "/images/product-6.jpg",
    category: "رجالي",
    badge: "خصم",
    description: "معطف شتوي فاخر من الصوف الناعم"
  }
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "أحمد محمد",
    text: "جودة ممتازة وتوصيل سريع! أنصح الجميع بالتسوق من متجري.",
    rating: 5,
    avatar: "أ"
  },
  {
    id: 2,
    name: "سارة علي",
    text: "الملابس أجمل بكثير من الصور. سأعود للشراء بالتأكيد!",
    rating: 5,
    avatar: "س"
  },
  {
    id: 3,
    name: "خالد العبدالله",
    text: "خدمة عملاء رائعة وأسعار منافسة. متجر موثوق ١٠٠٪",
    rating: 5,
    avatar: "خ"
  }
];

export const categories = [
  { id: 1, name: "رجالي", count: 45 },
  { id: 2, name: "نسائي", count: 62 },
  { id: 3, name: "أطفال", count: 28 },
  { id: 4, name: "إكسسوارات", count: 34 }
];

export const features = [
  {
    id: 1,
    title: "شحن مجاني",
    description: "على جميع الطلبات فوق 200 ريال",
    icon: "truck"
  },
  {
    id: 2,
    title: "إرجاع سهل",
    description: "إرجاع مجاني خلال 14 يوم",
    icon: "refresh"
  },
  {
    id: 3,
    title: "دفع آمن",
    description: "نضمن أمان معلوماتك 100%",
    icon: "shield"
  },
  {
    id: 4,
    title: "دعم 24/7",
    description: "فريق دعم متاح على مدار الساعة",
    icon: "headphones"
  }
];
