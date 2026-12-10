import { catalogProducts } from "./catalog";
import type { CatalogProduct } from "./catalog";

export type ProductStatus = "active" | "draft" | "out-of-stock";
export type StatusFilter = ProductStatus | "all";

export type AdminProduct = CatalogProduct & {
  stock: number;
  status: ProductStatus;
};

export const LOW_STOCK_LIMIT = 5;

export const statusLabels: Record<ProductStatus, string> = {
  active: "فعال",
  draft: "پیش‌نویس",
  "out-of-stock": "ناموجود",
};

export const statusFilters: { key: StatusFilter; title: string }[] = [
  { key: "all", title: "همه" },
  { key: "active", title: statusLabels.active },
  { key: "draft", title: statusLabels.draft },
  { key: "out-of-stock", title: statusLabels["out-of-stock"] },
];

// mock data, will be replaced by api
const stockById: Record<string, number> = {
  "1": 24,
  "2": 3,
  "3": 15,
  "4": 40,
  "5": 8,
  "6": 12,
  "7": 30,
  "8": 0,
};
const draftIds = new Set(["7"]);

const allProducts: AdminProduct[] = catalogProducts.map((product) => {
  const stock = stockById[product.id] ?? 0;
  const status: ProductStatus =
    stock === 0
      ? "out-of-stock"
      : draftIds.has(product.id)
        ? "draft"
        : "active";

  return { ...product, stock, status };
});

// unify arabic/persian letters and ignore half-space
const normalize = (text: string) =>
  text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, "")
    .trim()
    .toLowerCase();

export const isStatusFilter = (
  value: string | undefined,
): value is StatusFilter =>
  statusFilters.some((filter) => filter.key === value);

// replace with a real api call later
export async function getAdminProducts(filters: {
  q: string;
  status: StatusFilter;
}): Promise<{
  items: AdminProduct[];
  counts: Record<StatusFilter, number>;
}> {
  const query = normalize(filters.q);

  const counts: Record<StatusFilter, number> = {
    all: allProducts.length,
    active: allProducts.filter((p) => p.status === "active").length,
    draft: allProducts.filter((p) => p.status === "draft").length,
    "out-of-stock": allProducts.filter((p) => p.status === "out-of-stock")
      .length,
  };

  const items = allProducts
    .filter((product) => {
      if (filters.status !== "all" && product.status !== filters.status)
        return false;
      if (query && !normalize(product.name).includes(query)) return false;
      return true;
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  return { items, counts };
}
