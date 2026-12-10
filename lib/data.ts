export type CategorySlug = "men" | "women" | "kids" | "accessories";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: CategorySlug;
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

export const categoryNames: Record<CategorySlug, string> = {
  men: "رجالي",
  women: "نسائي",
  kids: "أطفال",
  accessories: "إكسسوارات",
};

export const products: Product[] = [
  {
    id: 1,
    name: "بليزر كتان فاخر",
    price: 349,
    originalPrice: 450,
    image: "/images/product-1.jpg",
    category: "men",
    badge: "خصم",
    description: "بليزر أنيق من الكتان الطبيعي، يناسب المناسبات الرسمية وغير الرسمية.",
  },
  {
    id: 2,
    name: "فستان قطني أنيق",
    price: 279,
    image: "/images/product-2.jpg",
    category: "women",
    badge: "جديد",
    description: "فستان صيفي مريح من القطن الطبيعي بتصميم عصري.",
  },
  {
    id: 3,
    name: "قميص كاجوال أسود",
    price: 149,
    image: "/images/product-3.jpg",
    category: "men",
    description: "قميص كاجوال عصري يناسب جميع المناسبات.",
  },
  {
    id: 4,
    name: "بنطال كتان أبيض",
    price: 199,
    originalPrice: 249,
    image: "/images/product-4.jpg",
    category: "men",
    badge: "الأكثر مبيعًا",
    description: "بنطال مريح من الكتان بقصّة عصرية.",
  },
  {
    id: 5,
    name: "سترة صوف زيتية",
    price: 329,
    image: "/images/product-5.jpg",
    category: "women",
    description: "سترة صوفية دافئة بلون زيتي جذّاب.",
  },
  {
    id: 6,
    name: "معطف صوف كحلي",
    price: 549,
    originalPrice: 699,
    image: "/images/product-6.jpg",
    category: "men",
    badge: "خصم",
    description: "معطف شتوي فاخر من الصوف الناعم.",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "أحمد محمد",
    text: "جودة ممتازة وتوصيل سريع! أنصح الجميع بالتسوّق من متجري.",
    rating: 5,
    avatar: "أ",
  },
  {
    id: 2,
    name: "سارة علي",
    text: "الملابس في الواقع أجمل بكثير منها في الصور. سأعود للشراء بالتأكيد!",
    rating: 5,
    avatar: "س",
  },
  {
    id: 3,
    name: "خالد العبدالله",
    text: "خدمة عملاء رائعة وأسعار منافسة. متجر موثوق 100%.",
    rating: 5,
    avatar: "خ",
  },
];

export const categories = (Object.keys(categoryNames) as CategorySlug[]).map((slug, index) => ({
  id: index + 1,
  slug,
  name: categoryNames[slug],
  count: products.filter((p) => p.category === slug).length,
}));

export const features = [
  {
    id: 1,
    title: "شحن مجاني",
    description: "للطلبات التي تتجاوز 200 ريال",
    icon: "truck",
  },
  {
    id: 2,
    title: "إرجاع سهل",
    description: "إرجاع مجاني خلال 14 يومًا",
    icon: "refresh",
  },
  {
    id: 3,
    title: "دفع آمن",
    description: "حماية كاملة لبياناتك",
    icon: "shield",
  },
  {
    id: 4,
    title: "دعم على مدار الساعة",
    description: "فريقنا في خدمتك 24/7",
    icon: "headphones",
  },
] as const;

export const sizes = ["S", "M", "L", "XL", "XXL"];

export function getProduct(id: number) {
  return products.find((p) => p.id === id);
}
