"use client";

import type { KeyboardEvent, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { ColorDot } from "@/components/ui/ColorDot";
import { Input } from "@/components/ui/Input";
import { formatNumber } from "@/lib/format";
import {
  COLOR_OPTIONS,
  CUPS,
  SIZES,
  parsePriceInput,
} from "@/lib/product-filters";
import type { ProductFilters } from "@/lib/product-filters";

type FilterPanelProps = {
  value: ProductFilters;
  onChange: (next: ProductFilters) => void;
};

const toggle = <T,>(list: T[], item: T): T[] =>
  list.includes(item) ? list.filter((i) => i !== item) : [...list, item];

const blurOnEnter = (e: KeyboardEvent<HTMLInputElement>) => {
  if (e.key === "Enter") e.currentTarget.blur();
};

type FilterChipProps = {
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

export function FilterChip({ selected, onClick, children }: FilterChipProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-caption transition-colors duration-state-change cursor-pointer ${
        selected
          ? "border-primary bg-soft-tint text-on-soft-tint"
          : "border-border-subtle bg-surface-card text-text-primary hover:border-primary"
      }`}
    >
      {children}
    </button>
  );
}

type FilterGroupProps = {
  title: string;
  count?: number; // number of active filters in this group
  defaultOpen?: boolean;
  children: ReactNode;
};

// native <details>: no js needed for open/close
function FilterGroup({
  title,
  count = 0,
  defaultOpen = true,
  children,
}: FilterGroupProps) {
  return (
    <details open={defaultOpen} className="group border-b border-border-subtle">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 py-4 [&::-webkit-details-marker]:hidden">
        <h3 className="flex items-center gap-2 text-label-lg text-text-primary">
          {title}
          {count > 0 ? (
            <span className="grid size-5 place-items-center rounded-full bg-primary text-caption text-on-primary">
              {formatNumber(count)}
            </span>
          ) : null}
        </h3>
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          className="text-text-secondary transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}

export function FilterPanel({ value, onChange }: FilterPanelProps) {
  const hasPrice = value.minPrice !== null || value.maxPrice !== null;

  // price is applied on blur / enter, so the page doesn't reload on every key
  const commitPrice = (
    field: "minPrice" | "maxPrice",
    input: HTMLInputElement,
  ) => {
    const parsed = parsePriceInput(input.value);
    if (parsed === null) input.value = "";

    let next: ProductFilters =
      field === "minPrice"
        ? { ...value, minPrice: parsed }
        : { ...value, maxPrice: parsed };

    // swap if min is bigger than max
    if (
      next.minPrice !== null &&
      next.maxPrice !== null &&
      next.minPrice > next.maxPrice
    ) {
      next = { ...next, minPrice: next.maxPrice, maxPrice: next.minPrice };
    }

    if (next.minPrice !== value.minPrice || next.maxPrice !== value.maxPrice) {
      onChange(next);
    }
  };

  return (
    <div>
      {/* cup */}
      <FilterGroup title="کاپ" count={value.cups.length}>
        <div className="flex flex-wrap gap-2">
          {CUPS.map((cup) => (
            <FilterChip
              key={cup}
              selected={value.cups.includes(cup)}
              onClick={() => onChange({ ...value, cups: toggle(value.cups, cup) })}
            >
              کاپ {cup}
            </FilterChip>
          ))}
        </div>
      </FilterGroup>

      {/* size */}
      <FilterGroup title="سایز" count={value.sizes.length}>
        <div className="flex flex-wrap gap-2">
          {SIZES.map((size) => (
            <FilterChip
              key={size}
              selected={value.sizes.includes(size)}
              onClick={() =>
                onChange({ ...value, sizes: toggle(value.sizes, size) })
              }
            >
              {formatNumber(Number(size))}
            </FilterChip>
          ))}
        </div>
      </FilterGroup>

      {/* color */}
      <FilterGroup title="رنگ" count={value.colors.length}>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map((option) => (
            <FilterChip
              key={option.key}
              selected={value.colors.includes(option.key)}
              onClick={() =>
                onChange({ ...value, colors: toggle(value.colors, option.key) })
              }
            >
              <ColorDot swatch={option.key} />
              {option.name}
            </FilterChip>
          ))}
        </div>
      </FilterGroup>

      {/* price */}
      <FilterGroup
        title="محدوده قیمت"
        count={hasPrice ? 1 : 0}
        defaultOpen={hasPrice}
      >
        <div className="grid grid-cols-2 gap-2">
          <label className="space-y-1">
            <span className="text-caption text-text-secondary">از</span>
            <Input
              key={`min-${value.minPrice ?? ""}`}
              dir="ltr"
              inputMode="numeric"
              placeholder="0"
              defaultValue={value.minPrice ?? ""}
              onBlur={(e) => commitPrice("minPrice", e.currentTarget)}
              onKeyDown={blurOnEnter}
              className="text-center"
            />
          </label>
          <label className="space-y-1">
            <span className="text-caption text-text-secondary">تا</span>
            <Input
              key={`max-${value.maxPrice ?? ""}`}
              dir="ltr"
              inputMode="numeric"
              placeholder="0"
              defaultValue={value.maxPrice ?? ""}
              onBlur={(e) => commitPrice("maxPrice", e.currentTarget)}
              onKeyDown={blurOnEnter}
              className="text-center"
            />
          </label>
        </div>
        <p className="mt-2 text-caption text-text-muted">قیمت‌ها به تومان</p>
      </FilterGroup>

      {/* in stock */}
      <button
        type="button"
        role="switch"
        aria-checked={value.inStock}
        onClick={() => onChange({ ...value, inStock: !value.inStock })}
        className="flex w-full items-center justify-between gap-3 pt-4 cursor-pointer"
      >
        <span className="text-label-lg text-text-primary">
          فقط کالاهای موجود
        </span>
        <span
          className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-state-change ${value.inStock ? "bg-primary" : "bg-border-subtle"}`}
        >
          <span
            className={`absolute top-0.5 size-5 rounded-full bg-white shadow transition-all duration-state-change ${value.inStock ? "inset-s-5.5" : "inset-s-0.5"}`}
          />
        </span>
      </button>
    </div>
  );
}