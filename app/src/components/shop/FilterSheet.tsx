"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FilterChip, FilterPanel } from "./FilterPanel";
import { SORT_OPTIONS, clearFacets } from "@/lib/product-filters";
import type { ProductFilters } from "@/lib/product-filters";

type FilterSheetProps = {
  open: boolean;
  onClose: () => void;
  filters: ProductFilters;
  onApply: (next: ProductFilters) => void;
};

export function FilterSheet({
  open,
  onClose,
  filters,
  onApply,
}: FilterSheetProps) {
  const [draft, setDraft] = useState<ProductFilters>(filters);
  const [prevOpen, setPrevOpen] = useState<boolean>(open);

  // start from the applied filters every time the sheet opens
  if (open !== prevOpen) {
    setPrevOpen(open);
    if (open) setDraft(filters);
  }

  // lock page scroll and close with escape
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 lg:hidden ${open ? "visible" : "invisible"}`}
    >
      {/* overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      {/* sheet */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="فیلتر و مرتب‌سازی"
        className={`absolute inset-x-0 bottom-0 flex max-h-[88vh] flex-col rounded-t-2xl bg-surface-card shadow-xl transition-transform duration-300 ease-out ${open ? "translate-y-0" : "translate-y-full"}`}
      >
        {/* header */}
        <div className="flex items-center justify-between border-b border-border-subtle p-4">
          <h2 className="text-headline-sm text-text-primary">
            فیلتر و مرتب‌سازی
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="flex size-9 items-center justify-center rounded-md text-text-primary transition-colors duration-state-change hover:bg-surface-muted cursor-pointer"
          >
            <X strokeWidth={1.75} />
          </button>
        </div>

        {/* content */}
        <div className="flex-1 space-y-5 overflow-y-hidden p-4">
          {/* sort */}
          <section className="space-y-3 border-b border-border-subtle pb-5">
            <h3 className="text-label-lg text-text-primary">مرتب‌سازی</h3>
            <div className="flex flex-wrap gap-2">
              {SORT_OPTIONS.map((option) => (
                <FilterChip
                  key={option.key}
                  selected={draft.sort === option.key}
                  onClick={() => setDraft({ ...draft, sort: option.key })}
                >
                  {option.title}
                </FilterChip>
              ))}
            </div>
          </section>

          <FilterPanel value={draft} onChange={setDraft} />
        </div>

        {/* actions */}
        <div className="flex items-center gap-3 border-t border-border-subtle p-4">
          <button
            type="button"
            onClick={() => setDraft(clearFacets(draft))}
            className="shrink-0 px-2 text-label-lg text-text-secondary transition-colors duration-state-change hover:text-primary cursor-pointer"
          >
            پاک کردن
          </button>
          <Button type="button" onClick={() => onApply(draft)}>
            نمایش نتایج
          </Button>
        </div>
      </div>
    </div>
  );
}