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

// must stay in sync with catalog.ts (same ids, slugs, category slugs, sizes, colors)
const colors = {
  plum: (inStock: boolean): ProductColor => ({
    id: "plum",
    name: "ارغوانی",
    swatch: "plum",
    inStock,
  }),
  black: (inStock: boolean): ProductColor => ({
    id: "black",
    name: "مشکی",
    swatch: "black",
    inStock,
  }),
  nude: (inStock: boolean): ProductColor => ({
    id: "nude",
    name: "کرم نود",
    swatch: "nude",
    inStock,
  }),
  white: (inStock: boolean): ProductColor => ({
    id: "white",
    name: "سفید",
    swatch: "white",
    inStock,
  }),
};

const ALL_SIZES: string[] = ["70", "75", "80", "85", "90", "95"];

// every size not listed in stock is treated as out of stock
const sizes = (inStock: string[]): ProductSize[] =>
  ALL_SIZES.map((label) => ({ label, inStock: inStock.includes(label) }));

const images = (src: string, name: string): ProductImage[] => [
  { src, alt: `${name} - تصویر اول` },
  { src, alt: `${name} - نمای پشت` },
  { src, alt: `${name} - جزئیات` },
];

const shippingNote =
  "ارسال کاملاً محرمانه و با پلمپ بهداشتی؛ نام و تصویر محصول روی جعبه درج نمی‌شود.";

// mock data, will be replaced by api
export const products: ProductDetail[] = [
  {
    id: "1",
    slug: "ava-lace-silk-bra",
    sku: "SKU-1840",
    name: "نیم‌تنه توری و ابریشمی آوا",
    categorySlug: "1",
    price: 1280000,
    badge: "ابریشم و دانتل فرانسوی",
    cup: "B",
    type: "فنردار",
    description:
      "نیم‌تنه توری و ابریشمی آوا با دانتل فرانسوی، فنر نرم و بندهای قابل تنظیم؛ فرمی طبیعی و راحت برای استفاده روزمره.",
    attributes: [
      { label: "کاپ", value: "B (اسفنجی)" },
      { label: "مدل", value: "توری فنردار" },
    ],
    images: featuredProducts.slice(0, 3).map((p, i) => ({
      src: p.img,
      alt: `نیم‌تنه توری و ابریشمی آوا - تصویر ${(i + 1).toLocaleString("fa-IR")}`,
    })),
    colors: [
      colors.black(true),
      colors.nude(true),
      colors.plum(true),
      colors.white(true),
    ],
    sizes: sizes(["70", "75", "80", "85", "90"]),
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
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "م. رضایی",
        rating: 5,
        date: "2026-03-10",
        comment:
          "بافتش واقعاً لطیفه و اصلاً ناز نیست. سایزهاش دقیق بود، کاپ B من رو کامل پوشش داد.",
        verified: true,
      },
      {
        id: "r-2",
        author: "س. کریمی",
        rating: 4,
        date: "2026-02-28",
        comment: "کامل بود و بسته‌بندی محرمانه هم بود. فقط سایز ۹۵ کپک زد زودتر.",
        verified: true,
      },
      {
        id: "r-3",
        author: "کاربر گرشا",
        rating: 5,
        date: "2026-02-14",
        comment: "دومین خریدم از گرشا، هر دو دفعه کیفیت عالی بود.",
        verified: true,
      },
    ],
  },
  {
    id: "2",
    slug: "zhila-seamless-bra",
    sku: "SKU-2210",
    name: "سوتین بدون درز ژیلا",
    categorySlug: "3",
    price: 960000,
    cup: "B",
    type: "اسفنجی",
    description:
      "سوتین اسفنجی ژیلا با بدنه‌ی بدون درز؛ زیر لباس کاملاً نامرئی و با پشتیبانی ملایم برای استفاده روزمره.",
    attributes: [
      { label: "کاپ", value: "B (اسفنجی)" },
      { label: "مدل", value: "پرسی بدون درز" },
    ],
    images: images(featuredProducts[1].img, "سوتین بدون درز ژیلا"),
    colors: [
      colors.nude(true),
      colors.black(true),
      colors.white(true),
    ],
    sizes: sizes(["70", "75", "80", "85"]),
    specs: [
      "ترکیب الیاف: ۸۲٪ پلی‌آمید، ۱۸٪ الاستان",
      "بدنه‌ی بدون درز با لبه‌های سیلیکونی ضد لغزش",
      "اسفنج پلافرم با فرم‌دهی ملایم",
      "کپ بدون فنر برای راحتی طولانی",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم",
      "در سایه خشک کنید",
      "اتو نزنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "ا. محمدی",
        rating: 5,
        date: "2026-04-02",
        comment: "زیر مانتو کاملاً دیده نمی‌شه، دقیقاً همون چیزی‌ه که دنبالش بودم.",
        verified: true,
      },
      {
        id: "r-2",
        author: "ن. احمدی",
        rating: 4,
        date: "2026-03-15",
        comment: "باصفای خوبی داره. پشتیبانیش ملایمه، برای کاپ B عالیه.",
        verified: false,
      },
    ],
  },
  {
    id: "3",
    slug: "yas-lace-set",
    sku: "SKU-3105",
    name: "ست توری عروسکی یاس",
    categorySlug: "6",
    price: 1640000,
    cup: "C",
    type: "توری",
    description:
      "ست سوتین و شورت توری یاس با دانتل عروسکی؛ هماهنگ، محکم و با پوشش کامل، مناسب برای مهمانی و استفاده روزمره.",
    attributes: [
      { label: "کاپ", value: "C (اسفنجی)" },
      { label: "مدل", value: "ست فنردار" },
    ],
    images: images(featuredProducts[2].img, "ست توری عروسکی یاس"),
    colors: [
      colors.white(true),
      colors.plum(true),
      colors.black(true),
    ],
    sizes: sizes(["75", "80", "85"]),
    specs: [
      "ترکیب الیاف: ۸۵٪ پلی‌آمید، ۱۵٪ الاستان",
      "دانتل عروسکی با برش‌های دقیق",
      "پشت‌بند پهن با پشتیبانی قوی",
      "شورت با کمر کشی ملایم و پوشش کامل",
    ],
    care: [
      "شست‌وشو با دست و آب سرد",
      "دانتل را کف ندهید",
      "در سایه و به‌صورت افقی خشک کنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "ف. نوری",
        rating: 5,
        date: "2026-03-22",
        comment: "ست خیلی شیکه و دقیقاً هم‌رنگ بود. دوختش تمیزه.",
        verified: true,
      },
    ],
  },
  {
    id: "4",
    slug: "mahoor-silk-bra",
    sku: "SKU-1420",
    name: "سوتین ابریشمی ماهور",
    categorySlug: "2",
    price: 1120000,
    cup: "A",
    type: "بدون فنر",
    description:
      "سوتین ابریشمی ماهور با کپ بدون فنر و پارچه‌ی لطیف؛ گزینه‌ای سبک و راحت برای کسانی که فرم طبیعی می‌خواهند.",
    attributes: [
      { label: "کاپ", value: "A (اسفنجی)" },
      { label: "مدل", value: "ابریشم بدون فنر" },
    ],
    images: images(featuredProducts[3].img, "سوتین ابریشمی ماهور"),
    colors: [
      colors.plum(true),
      colors.nude(true),
    ],
    sizes: sizes(["70", "75", "80"]),
    specs: [
      "ترکیب الیاف: ۹۰٪ پلی‌آمید، ۱۰٪ الاستان",
      "کپ بدون فنر با حمایت طبیعی",
      "پارچه‌ی نازک و خنک برای استفاده طولانی",
      "بندهای باریک قابل تنظیم",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم",
      "از وایتکس استفاده نکنید",
      "در سایه خشک کنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "کاربر گرشا",
        rating: 4,
        date: "2026-02-20",
        comment: "برای روزای گرم خیلی سبکه و راحت.",
        verified: true,
      },
    ],
  },
  {
    id: "5",
    slug: "nasrin-lace-bra",
    sku: "SKU-1610",
    name: "سوتین دانتل نسرین",
    categorySlug: "5",
    price: 1350000,
    cup: "D",
    type: "فنردار",
    description:
      "سوتین دانتل نسرین با کاپ D و پشتیبانی قوی؛ طراحی پنهان و محکم برای فرم‌های بزرگ‌تر.",
    attributes: [
      { label: "کاپ", value: "D (اسفنجی)" },
      { label: "مدل", value: "دانتل فنردار" },
    ],
    images: images(featuredProducts[4].img, "سوتین دانتل نسرین"),
    colors: [
      colors.black(true),
      colors.plum(true),
    ],
    sizes: sizes(["80", "85", "90", "95"]),
    specs: [
      "ترکیب الیاف: ۸۸٪ پلی‌آمید، ۱۲٪ الاستان",
      "دانتل پنهان با حمایت قوی",
      "بندهای پهن ضد فشار",
      "پشت‌بند چهارردیفه با قفل‌های محکم",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم",
      "در سایه خشک کنید",
      "اتو نزنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "ز. حسینی",
        rating: 5,
        date: "2026-01-28",
        comment: "دومین سایز D که امتحان کردم، تنها یکی که واقعاً پشتش رو محکم نگه می‌دارد.",
        verified: true,
      },
      {
        id: "r-2",
        author: "کاربر گرشا",
        rating: 4,
        date: "2026-01-10",
        comment: "کامل بود و سریع رسید.",
        verified: true,
      },
    ],
  },
  {
    id: "6",
    slug: "plum-lace-bra",
    sku: "SKU-2075",
    name: "سوتین دانتل ارغوان",
    categorySlug: "5",
    price: 1420000,
    cup: "D",
    type: "فنردار",
    description:
      "سوتین دانتل ارغوان با پشتیبانی قوی و دانتل پنهان؛ رنگ ارغوانی عمیق و دوختی محکم برای کاپ‌های بزرگ.",
    attributes: [
      { label: "کاپ", value: "D (اسفنجی)" },
      { label: "مدل", value: "دانتل فنردار" },
    ],
    images: images(featuredProducts[4].img, "سوتین دانتل ارغوان"),
    colors: [
      colors.plum(true),
      colors.black(true),
    ],
    sizes: sizes(["80", "85", "90"]),
    specs: [
      "ترکیب الیاف: ۸۸٪ پلی‌آمید، ۱۲٪ الاستان",
      "دانتل پنهان با حمایت قوی",
      "بندهای پهن قابل تنظیم",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم",
      "در سایه خشک کنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [],
  },
  {
    id: "7",
    slug: "baran-cotton-bra",
    sku: "SKU-1180",
    name: "سوتین نخی باران",
    categorySlug: "2",
    price: 780000,
    cup: "B",
    type: "بدون فنر",
    description:
      "سوتین نخی باران با پارچه‌ی نرم و تنفس‌پذیر و کپ بدون فنر؛ مناسب برای استفاده روزمره و پوست‌های حساس.",
    attributes: [
      { label: "کاپ", value: "B (اسفنجی)" },
      { label: "مدل", value: "نخی بدون فنر" },
    ],
    images: images(featuredProducts[3].img, "سوتین نخی باران"),
    colors: [
      colors.nude(true),
      colors.black(true),
      colors.white(true),
    ],
    sizes: sizes(["70", "75", "80", "85"]),
    specs: [
      "ترکیب الیاف: ۵۰٪ نخی، ۴۵٪ پلی‌آمید، ۵٪ الاستان",
      "کپ بدون فنر با حمایت سبک",
      "پارچه‌ی تنفس‌پذیر ضد حساسیت",
    ],
    care: [
      "شست‌وشو با دست و آب ولرم",
      "از مواد سفیدکننده استفاده نکنید",
    ],
    shippingNote,
    maxQty: 5,
    reviews: [
      {
        id: "r-1",
        author: "م. صادقی",
        rating: 4,
        date: "2026-03-30",
        comment: "پارچه‌اش خیلی نرمه، برای پوست حساسم عالیه.",
        verified: true,
      },
    ],
  },
  {
    id: "8",
    slug: "mino-satin-bralette",
    sku: "SKU-1290",
    name: "نیم‌تنه ساتن مینو",
    categorySlug: "4",
    price: 1570000,
    cup: "C",
    type: "اسفنجی",
    description:
      "نیم‌تنه ساتن مینو با پارچه‌ی براق و طراحی مدرن؛ یک انتخاب لوکس و راحت برای مهمانی‌ها و استفاده خاص.",
    attributes: [
      { label: "کاپ", value: "C (اسفنجی)" },
      { label: "مدل", value: "ساتن اسفنجی" },
    ],
    images: images(featuredProducts[1].img, "نیم‌تنه ساتن مینو"),
    colors: [colors.plum(true)],
    sizes: sizes([]),
    specs: [
      "ترکیب الیاف: ۷۰٪ ساتن، ۲۵٪ پلی‌آمید، ۵٪ الاستان",
      "پارچه‌ی براق با درخشش ملایم",
      "اسفنج پلافرم با فرم‌دهی ملایم",
    ],
    care: [
      "شست‌وشو با دست و آب سرد",
      "در سایه و به‌صورت افقی خشک کنید",
      "اتو نزنید",
    ],
    shippingNote,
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
