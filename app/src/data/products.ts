export type Product = {
  id: string;
  name: string;
  cup: "A" | "B" | "C" | "D";
  type: string;
  price: number; // toman
  img: string;
};

// mock data will replace by api
export const featuredProducts: Product[] = [
  {
    id: "1",
    name: "نیم‌تنه توری و ابریشمی آوا",
    img: "/products/product-1.jpeg",
    price: 1280000,
    cup: "B",
    type: "فنردار",
  },
  {
    id: "2",
    name: "سوتین بدون درز ژیلا",
    img: "/products/product-2.jpeg",
    price: 960000,
    cup: "B",
    type: "اسفنجی",
  },
  {
    id: "3",
    name: "ست توری عروسکی یاس",
    img: "/products/product-3.jpeg",
    price: 1640000,
    cup: "C",
    type: "توری",
  },
  {
    id: "4",
    name: "سوتین ابریشمی ماهور",
    img: "/products/product-4.jpeg",
    price: 1120000,
    cup: "A",
    type: "بدون فنر",
  },
  {
    id: "5",
    name: "سوتین دانتل نسرین",
    img: "/products/product-5.jpeg",
    price: 1350000,
    cup: "D",
    type: "فنردار",
  },
];
