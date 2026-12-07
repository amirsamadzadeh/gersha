"use client";

import { useState, useTransition } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SlidersHorizontal } from "lucide-react";
import { Select } from "@/components/ui/Select";
import { ActiveFilterChips } from "./ActiveFilterChips";
import { FilterPanel } from "./FilterPanel";
import { FilterSheet } from "./FilterSheet";
import { formatNumber } from "@/lib/format";
import {
  SORT_OPTIONS,
  activeFilterCount,
  clearFacets,
  filtersToQuery,
} from "@/lib/product-filters";
import type { ProductFilters, SortKey } from "@/lib/product-filters";

type ProductsShellProps = {
  filters: ProductFilters;
  categoryTitle?: string;
  children: ReactNode; // product grid (server component)
};

export function ProductsShell({
  filters,
  categoryTitle,
  children,
}: ProductsShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [sheetOpen, setSheetOpen] = useState<boolean>(false);

  const activeCount = activeFilterCount(filters);

  // filters live in the url, so the page is shareable and back button works
  const apply = (next: ProductFilters) => {
    // any filter or sort change starts again from page 1
    const query = filtersToQuery({ ...next, page: 1 });

    startTransition(() => {
      router.push(query ? `${pathname}?${query}` : pathname, {
        scroll: false,
      });
    });
  };

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
      {/* sidebar (desktop) */}
      <aside className="scrollbar-subtle sticky top-24 hidden max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-lg border border-border-subtle bg-surface-card p-5 lg:block">
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-headline-sm text-text-primary">فیلترها</h2>
          {activeCount > 0 ? (
            <button
              type="button"
              onClick={() => apply(clearFacets(filters))}
              className="text-caption text-primary transition-colors duration-state-change hover:text-primary-hover cursor-pointer"
            >
              پاک کردن همه
            </button>
          ) : null}
        </div>

        <FilterPanel value={filters} onChange={apply} />
      </aside>

      {/* content */}
      <div className="min-w-0 space-y-4">
        {/* toolbar */}
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border-subtle bg-surface-card p-3 lg:p-4">
          {/* filter button (mobile) */}
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            className="inline-flex items-center gap-2 rounded-md border border-border-subtle px-3 py-2 text-label-lg text-text-primary transition-colors duration-state-change hover:border-primary cursor-pointer lg:hidden"
          >
            <SlidersHorizontal size={18} strokeWidth={1.75} />
            فیلتر و مرتب‌سازی
            {activeCount > 0 ? (
              <span className="grid size-5 place-items-center rounded-full bg-primary text-caption text-on-primary">
                {formatNumber(activeCount)}
              </span>
            ) : null}
          </button>

          {/* active filters */}
          <div className="order-3 w-full empty:hidden lg:order-none lg:w-auto lg:flex-1">
            <ActiveFilterChips
              filters={filters}
              categoryTitle={categoryTitle}
              onChange={apply}
            />
          </div>

          {/* sort (desktop) */}
          <label className="ms-auto hidden items-center gap-2 lg:flex">
            <span className="text-caption text-text-secondary">
              مرتب‌سازی:
            </span>
            <Select
              value={filters.sort}
              onChange={(e) =>
                apply({ ...filters, sort: e.target.value as SortKey })
              }
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.title}
                </option>
              ))}
            </Select>
          </label>
        </div>

        {/* products */}
        <div
          aria-busy={isPending}
          className={`transition-opacity duration-state-change ${isPending ? "opacity-60" : "opacity-100"}`}
        >
          {children}
        </div>
      </div>

      {/* filter sheet (mobile) */}
      <FilterSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        filters={filters}
        onApply={(next) => {
          apply(next);
          setSheetOpen(false);
        }}
      />
    </div>
  );
}