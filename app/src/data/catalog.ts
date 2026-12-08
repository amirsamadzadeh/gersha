import { featuredProducts } from "./products";
import type { Product } from "./products";
import type { SwatchKey } from "./product-detail";
import type { ProductFilters, SortKey } from "@/lib/product-filters";

export type CatalogProduct = Product & {
  slug: string;
  categorySlug: string; // same as slug in categories.ts
  sizes: string[]; // sizes in stock
  colors: SwatchKey[];
  inStock: boolean;
  createdAt: string; // ISO
};

const byId = (id: string) => featuredProducts.find((p) => p.id === id)!;

// mock data, will be replaced by api
export const catalogProducts: CatalogProduct[] = [
  {
    ...byId("1"),
    slug: "ava-lace-silk-bra",
    categorySlug: "1",
    sizes: ["70", "75", "80", "85", "90"],
    colors: ["plum", "black", "nude", "white"],
    inStock: true,
    createdAt: "2026-11-20",
  },
  {
    ...byId("2"),
    slug: "zhila-seamless-bra",
    categorySlug: "3",
    sizes: ["70", "75", "80", "85"],
    colors: ["nude", "black", "white"],
    inStock: true,
    createdAt: "2026-11-12",
  },
  {
    ...byId("3"),
    slug: "yas-lace-set",
    categorySlug: "6",
    sizes: ["75", "80", "85"],
    colors: ["white", "plum", "black"],
    inStock: true,
    createdAt: "2026-11-05",
  },
  {
    ...byId("4"),
    slug: "mahoor-silk-bra",
    categorySlug: "2",
    sizes: ["70", "75", "80"],
    colors: ["plum", "nude"],
    inStock: true,
    createdAt: "2026-10-28",
  },
  {
    ...byId("5"),
    slug: "nasrin-lace-bra",
    categorySlug: "5",
    sizes: ["80", "85", "90", "95"],
    colors: ["black", "plum"],
    inStock: true,
    createdAt: "2026-10-20",
  },
  {
    id: "6",
    name: "سوتین دانتل ارغوان",
    cup: "D",
    type: "فنردار",
    price: 1420000,
    img: byId("5").img,
    slug: "plum-lace-bra",
    categorySlug: "5",
    sizes: ["80", "85", "90"],
    colors: ["plum", "black"],
    inStock: true,
    createdAt: "2026-10-12",
  },
  {
    id: "7",
    name: "سوتین نخی باران",
    cup: "B",
    type: "بدون فنر",
    price: 780000,
    img: byId("4").img,
    slug: "baran-cotton-bra",
    categorySlug: "2",
    sizes: ["70", "75", "80", "85"],
    colors: ["nude", "black", "white"],
    inStock: true,
    createdAt: "2026-09-30",
  },
  {
    id: "8",
    name: "نیم‌تنه ساتن مینو",
    cup: "C",
    type: "اسفنجی",
    price: 1570000,
    img: byId("2").img,
    slug: "mino-satin-bralette",
    categorySlug: "4",
    sizes: [],
    colors: ["plum"],
    inStock: false,
    createdAt: "2026-09-18",
  },
];

// unify arabic/persian letters and ignore half-space
const normalize = (text: string) =>
  text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, "")
    .trim()
    .toLowerCase();

const sorters: Record<
  SortKey,
  (a: CatalogProduct, b: CatalogProduct) => number
> = {
  newest: (a, b) => b.createdAt.localeCompare(a.createdAt),
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
};

export const PAGE_SIZE = 3;

export type ProductsResult = {
  items: CatalogProduct[];
  total: number;
  page: number;
  totalPages: number;
};

// replace with a real api call later (send the filters and page as query params)
export async function getProducts(
  filters: ProductFilters,
): Promise<ProductsResult> {
  const search = filters.search ? normalize(filters.search) : null;

  const filtered = catalogProducts
    .filter((product) => {
      if (filters.category && product.categorySlug !== filters.category)
        return false;
      if (search && !normalize(product.name).includes(search)) return false;
      if (filters.cups.length && !filters.cups.includes(product.cup))
        return false;
      if (
        filters.sizes.length &&
        !filters.sizes.some((size) => product.sizes.includes(size))
      )
        return false;
      if (
        filters.colors.length &&
        !filters.colors.some((color) => product.colors.includes(color))
      )
        return false;
      if (filters.minPrice !== null && product.price < filters.minPrice)
        return false;
      if (filters.maxPrice !== null && product.price > filters.maxPrice)
        return false;
      if (filters.inStock && !product.inStock) return false;

      return true;
    })
    .sort(sorters[filters.sort]);

  const start = (filters.page - 1) * PAGE_SIZE;

  return {
    items: filtered.slice(start, start + PAGE_SIZE),
    total: filtered.length,
    page: filters.page,
    totalPages: Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)),
  };
}
