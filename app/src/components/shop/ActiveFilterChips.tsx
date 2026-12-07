"use client";

import { X } from "lucide-react";
import { formatNumber, formatPrice } from "@/lib/format";
import { COLOR_OPTIONS, clearAll } from "@/lib/product-filters";
import type { ProductFilters } from "@/lib/product-filters";

type ActiveFilterChipsProps = {
  filters: ProductFilters;
  categoryTitle?: string;
  onChange: (next: ProductFilters) => void;
};

type Chip = {
  key: string;
  label: string;
  next: ProductFilters; // filters after removing this chip
};

const priceLabel = (min: number | null, max: number | null) => {
  if (min !== null && max !== null)
    return `از ${formatNumber(min)} تا ${formatPrice(max)}`;
  if (min !== null) return `از ${formatPrice(min)}`;
  return `تا ${formatPrice(max ?? 0)}`;
};

export function ActiveFilterChips({
  filters,
  categoryTitle,
  onChange,
}: ActiveFilterChipsProps) {
  const chips: Chip[] = [];

  if (filters.category && categoryTitle) {
    chips.push({
      key: "category",
      label: categoryTitle,
      next: { ...filters, category: null },
    });
  }

  if (filters.search) {
    chips.push({
      key: "search",
      label: `جستجو: ${filters.search}`,
      next: { ...filters, search: null },
    });
  }

  filters.cups.forEach((cup) =>
    chips.push({
      key: `cup-${cup}`,
      label: `کاپ ${cup}`,
      next: { ...filters, cups: filters.cups.filter((c) => c !== cup) },
    }),
  );

  filters.sizes.forEach((size) =>
    chips.push({
      key: `size-${size}`,
      label: `سایز ${formatNumber(Number(size))}`,
      next: { ...filters, sizes: filters.sizes.filter((s) => s !== size) },
    }),
  );

  filters.colors.forEach((color) =>
    chips.push({
      key: `color-${color}`,
      label: COLOR_OPTIONS.find((option) => option.key === color)?.name ?? color,
      next: { ...filters, colors: filters.colors.filter((c) => c !== color) },
    }),
  );

  if (filters.minPrice !== null || filters.maxPrice !== null) {
    chips.push({
      key: "price",
      label: priceLabel(filters.minPrice, filters.maxPrice),
      next: { ...filters, minPrice: null, maxPrice: null },
    });
  }

  if (filters.inStock) {
    chips.push({
      key: "inStock",
      label: "فقط موجود",
      next: { ...filters, inStock: false },
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="hidden text-caption text-text-secondary lg:inline">
        فیلترهای فعال:
      </span>

      {chips.map((chip) => (
        <button
          key={chip.key}
          type="button"
          onClick={() => onChange(chip.next)}
          aria-label={`حذف فیلتر ${chip.label}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-soft-tint px-3 py-1 text-caption text-on-soft-tint transition-colors duration-state-change hover:bg-border-subtle cursor-pointer"
        >
          {chip.label}
          <X size={14} strokeWidth={2} aria-hidden="true" />
        </button>
      ))}

      {chips.length > 1 ? (
        <button
          type="button"
          onClick={() => onChange(clearAll(filters))}
          className="px-2 text-caption text-text-secondary transition-colors duration-state-change hover:text-primary cursor-pointer"
        >
          پاک کردن همه
        </button>
      ) : null}
    </div>
  );
}