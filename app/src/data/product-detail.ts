import { featuredProducts } from "./products";

export type SwatchKey = "plum" | "black" | "nude" | "white";

export type ProductColor = {
  id: string;
  name: string;
  swatch: SwatchKey;
  inStock: boolean;
};

export type ProductSize = {
  label: string;
  inStock: boolean;
};

export type ProductImage = {
  src: string;
  alt: string;
};

export type ProductReview = {
  id: string;
  author: string;
  rating: number; // 1 to 5
  date: string; // ISO
  comment: string;
  verified: boolean;
};

export type ProductDetail = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categorySlug: string;
  cup: "A" | "B" | "C" | "D";
  type: string;
  price: number; // toman
  badge?: string;
  description: string;
  attributes: { label: string; value: string }[];
  images: ProductImage[];
  colors: ProductColor[];
  sizes: ProductSize[];
  specs: string[];
  care: string[];
  shippingNote: string;
  maxQty: number;
  reviews: ProductReview[];
};

// mock data, will be replaced by api
const products: ProductDetail[] = [
  {
    id: "1",
    slug: "ava-lace-silk-bra",
    sku: "SKU-1840",
    name: "نیم‌تنه توری و ابریشمی آوا",
    categorySlug: "underwire",
    price: 1280000,
    badge: "ابریشم و دانتل فرانسوی",
    cup: "B",
    type: "فنردار",
    description:
      "نیم‌تنه توری و ابریشمی آوا با دانتل فرانسوی، فنر نرم و بندهای قابل تنظیم؛ فرمی طبیعی و راحت برای استفاده روزمره. ارسال محرمانه به سراسر ایران.",
    attributes: [
      { label: "کاپ", value: "B (اسفنجی)" },
      { label: "مدل", value: "توری فنردار" },
    ],
    images: featuredProducts.slice(0, 3).map((p, i) => ({
      src: p.img,
      alt: `نیم‌تنه توری و ابریشمی آوا - تصویر ${(i + 1).toLocaleString("fa-IR")}`,
    })),
    colors: [
      { id: "black", name: "مشکی", swatch: "black", inStock: true },
      { id: "nude", name: "کرم نود", swatch: "nude", inStock: true },
      { id: "plum", name: "ارغوانی", swatch: "plum", inStock: true },
      { id: "white", name: "سفید", swatch: "white", inStock: true },
    ],
    sizes: [
      { label: "70", inStock: true },
      { label: "75", inStock: true },
      { label: "80", inStock: true },
      { label: "85", inStock: true },
      { label: "90", inStock: true },
      { label: "95", inStock: false },
    ],
    specs: [
      "ترکیب الیاف: ۷۸٪ پلی‌آمید، ۱۴٪ ابریشم، ۸٪ الاستان",
      "دانتل فرانسوی با لبه‌ی بدون درز",
      "فنر نرم و انعطاف‌پذیر",
      "بندهای پهن و قابل تنظیم",
      "پشت‌بند سه‌ردیفه با سه قفل",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم (حداکثر ۳۰ درجه)",
      "از وایتکس و مواد سفیدکننده استفاده نکنید",
      "در سایه و به‌صورت افقی خشک کنید",
      "اتو و خشک‌شویی توصیه نمی‌شود",
    ],
    shippingNote:
      "ارسال کاملاً محرمانه و با پلمپ بهداشتی؛ نام و تصویر محصول روی جعبه درج نمی‌شود.",
    maxQty: 5,
    reviews: [],
  },
];

// replace these with real api calls later
export async function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getAllProductSlugs() {
  return products.map((product) => product.slug);
}
