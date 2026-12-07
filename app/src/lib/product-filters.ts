import type { SwatchKey } from "@/data/product-detail";

export type Cup = "A" | "B" | "C" | "D";
export type SortKey = "newest" | "price-asc" | "price-desc";

export type ProductFilters = {
  cups: Cup[];
  sizes: string[];
  colors: SwatchKey[];
  page: number;
  minPrice: number | null;
  maxPrice: number | null;
  inStock: boolean;
  sort: SortKey;
  category: string | null;
  search: string | null;
};

export type RawParams = Record<string, string | string[] | undefined>;

export const CUPS: Cup[] = ["A", "B", "C", "D"];

export const SIZES: string[] = ["70", "75", "80", "85", "90", "95"];

export const COLOR_OPTIONS: { key: SwatchKey; name: string }[] = [
  { key: "black", name: "مشکی" },
  { key: "nude", name: "کرم نود" },
  { key: "plum", name: "ارغوانی" },
  { key: "white", name: "سفید" },
];

export const SORT_OPTIONS: { key: SortKey; title: string }[] = [
  { key: "newest", title: "جدیدترین" },
  { key: "price-asc", title: "ارزان‌ترین" },
  { key: "price-desc", title: "گران‌ترین" },
];

const DEFAULT_SORT: SortKey = "newest";

const first = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value;

// "B,C" -> ["B", "C"]
const list = (value: string | string[] | undefined) =>
  (first(value) ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const toPrice = (value: string | string[] | undefined) => {
  const number = Number(first(value));
  return Number.isFinite(number) && number > 0 ? number : null;
};

const toPage = (value: string | string[] | undefined) => {
  const number = Math.floor(Number(first(value)));
  return Number.isFinite(number) && number > 1 ? number : 1;
};

// url -> filters
export function parseFilters(params: RawParams): ProductFilters {
  const sort = first(params.sort);

  return {
    cups: list(params.cup).filter((cup): cup is Cup =>
      CUPS.includes(cup as Cup),
    ),
    sizes: list(params.size).filter((size) => SIZES.includes(size)),
    colors: list(params.color).filter((color): color is SwatchKey =>
      COLOR_OPTIONS.some((option) => option.key === color),
    ),
    minPrice: toPrice(params.minPrice),
    maxPrice: toPrice(params.maxPrice),
    inStock: first(params.inStock) === "1",
    sort: SORT_OPTIONS.some((option) => option.key === sort)
      ? (sort as SortKey)
      : DEFAULT_SORT,
    category: first(params.category) || null,
    search: first(params.search)?.trim() || null,
    page: toPage(params.page),
  };
}

// filters -> url query (empty values are skipped to keep the url short)
export function filtersToQuery(filters: ProductFilters): string {
  const params = new URLSearchParams();

  if (filters.category) params.set("category", filters.category);
  if (filters.search) params.set("search", filters.search);
  if (filters.cups.length) params.set("cup", filters.cups.join(","));
  if (filters.sizes.length) params.set("size", filters.sizes.join(","));
  if (filters.colors.length) params.set("color", filters.colors.join(","));
  if (filters.minPrice !== null)
    params.set("minPrice", String(filters.minPrice));
  if (filters.maxPrice !== null)
    params.set("maxPrice", String(filters.maxPrice));
  if (filters.inStock) params.set("inStock", "1");
  if (filters.sort !== DEFAULT_SORT) params.set("sort", filters.sort);
  if (filters.page > 1) params.set("page", String(filters.page));
  return params.toString().replace(/%2C/g, ",");
}

// number of filters shown in the sidebar (category and search are separate chips)
export const activeFilterCount = (filters: ProductFilters) =>
  filters.cups.length +
  filters.sizes.length +
  filters.colors.length +
  (filters.minPrice !== null || filters.maxPrice !== null ? 1 : 0) +
  (filters.inStock ? 1 : 0);

// reset the sidebar filters only
export const clearFacets = (filters: ProductFilters): ProductFilters => ({
  ...filters,
  cups: [],
  sizes: [],
  colors: [],
  minPrice: null,
  maxPrice: null,
  inStock: false,
});

// reset everything except the sort
export const clearAll = (filters: ProductFilters): ProductFilters => ({
  ...clearFacets(filters),
  category: null,
  search: null,
});

// "۵۰۰,۰۰۰" or "500000" -> 500000
export function parsePriceInput(value: string): number | null {
  const digits = value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632))
    .replace(/\D/g, "");

  const number = Number(digits);
  return digits && number > 0 ? number : null;
}
