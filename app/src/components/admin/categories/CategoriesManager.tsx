"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import type {
  AdminCategoriesData,
  CupSizeItem,
  ProductTypeItem,
  WorkshopColorItem,
} from "@/data/admin-categories";
import { formatNumber } from "@/lib/format";

interface Props {
  initialData: AdminCategoriesData;
}

const inputClass =
  "h-10 min-w-0 flex-1 rounded-md border border-border-subtle bg-surface-canvas px-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary";

export function CategoriesManager({ initialData }: Props) {
  const [types, setTypes] = useState<ProductTypeItem[]>(initialData.types);
  const [cups, setCups] = useState<CupSizeItem[]>(initialData.cups);
  const [colors, setColors] = useState<WorkshopColorItem[]>(initialData.colors);

  const [newTypeName, setNewTypeName] = useState("");
  const [newTypeSlug, setNewTypeSlug] = useState("");
  const [newCup, setNewCup] = useState("");
  const [newColorName, setNewColorName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#7A1C4B");

  const handleAddType = (e: FormEvent) => {
    e.preventDefault();
    const name = newTypeName.trim();
    if (!name) return;

    const slug =
      newTypeSlug.trim().toLowerCase().replace(/\s+/g, "-") ||
      `cat-${Date.now()}`;

    // TODO(backend): POST /api/categories
    setTypes((prev) => [
      ...prev,
      { id: `t-${Date.now()}`, name, slug, productsCount: 0 },
    ]);
    setNewTypeName("");
    setNewTypeSlug("");
  };

  const handleDeleteType = (id: string) => {
    // TODO(backend): DELETE /api/categories/:id
    setTypes((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddCup = (e: FormEvent) => {
    e.preventDefault();
    const label = newCup.trim().toUpperCase();
    if (!label || cups.some((c) => c.label === label)) return;

    // TODO(backend): POST /api/cups
    setCups((prev) => [
      ...prev,
      { id: `cup-${Date.now()}`, label, productsCount: 0 },
    ]);
    setNewCup("");
  };

  const handleDeleteCup = (id: string) => {
    // TODO(backend): DELETE /api/cups/:id
    setCups((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddColor = (e: FormEvent) => {
    e.preventDefault();
    const name = newColorName.trim();
    if (!name) return;

    // TODO(backend): POST /api/colors
    setColors((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, name, hex: newColorHex },
    ]);
    setNewColorName("");
  };

  const handleDeleteColor = (id: string) => {
    // TODO(backend): DELETE /api/colors/:id
    setColors((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
      {/* ستون راست: دسته‌بندی‌ها / انواع محصول */}
      <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:col-span-7 lg:p-6">
        <div className="border-b border-border-subtle pb-3">
          <h2 className="text-label-lg text-text-primary">
            دسته‌بندی‌ها (انواع محصول)
          </h2>
          <p className="text-caption text-text-secondary">
            در فیلتر فروشگاه و فرم ثبت محصول نمایش داده می‌شوند
          </p>
        </div>

        <form onSubmit={handleAddType} className="flex flex-wrap gap-2">
          <input
            type="text"
            required
            placeholder="نام دسته (مثلاً: مجلسی)"
            value={newTypeName}
            onChange={(e) => setNewTypeName(e.target.value)}
            className={inputClass}
          />
          <input
            type="text"
            dir="ltr"
            placeholder="slug (اختیاری)"
            value={newTypeSlug}
            onChange={(e) => setNewTypeSlug(e.target.value)}
            className={`${inputClass} sm:max-w-[160px] text-left`}
          />
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
            افزودن
          </button>
        </form>

        <ul className="divide-y divide-border-subtle rounded-md border border-border-subtle">
          {types.map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 px-4 py-3"
            >
              <div className="min-w-0">
                <p className="truncate text-label-lg text-text-primary">
                  {item.name}
                </p>
                <p className="text-caption text-text-secondary" dir="ltr">
                  /{item.slug}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="rounded-full bg-surface-muted px-2.5 py-0.5 text-caption text-text-secondary tabular-nums">
                  {formatNumber(item.productsCount)} محصول
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteType(item.id)}
                  aria-label={`حذف ${item.name}`}
                  className="cursor-pointer text-text-muted transition-colors hover:text-danger"
                >
                  <Trash2 size={16} strokeWidth={1.75} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ستون چپ: سایز کاپ‌ها + پالت رنگی کارگاه */}
      <div className="space-y-4 lg:col-span-5 lg:space-y-6">
        {/* سایز کاپ‌ها */}
        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <div className="border-b border-border-subtle pb-3">
            <h2 className="text-label-lg text-text-primary">سایز کاپ‌ها</h2>
          </div>

          <form onSubmit={handleAddCup} className="flex gap-2">
            <input
              type="text"
              dir="ltr"
              required
              maxLength={4}
              placeholder="مثلاً: E یا DDD"
              value={newCup}
              onChange={(e) => setNewCup(e.target.value)}
              className={`${inputClass} text-left`}
            />
            <button
              type="submit"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
            >
              <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
              افزودن
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {cups.map((cup) => (
              <span
                key={cup.id}
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-canvas px-3 py-1.5 text-caption text-text-primary"
              >
                <span>کاپ {cup.label}</span>
                <span className="text-text-secondary tabular-nums">
                  ({formatNumber(cup.productsCount)})
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteCup(cup.id)}
                  aria-label={`حذف کاپ ${cup.label}`}
                  className="cursor-pointer text-text-muted transition-colors hover:text-danger"
                >
                  <Trash2 size={13} strokeWidth={1.75} />
                </button>
              </span>
            ))}
          </div>
        </section>

        {/* پالت رنگی کارگاه */}
        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <div className="border-b border-border-subtle pb-3">
            <h2 className="text-label-lg text-text-primary">
              پالت رنگی کارگاه
            </h2>
            <p className="text-caption text-text-secondary">
              رنگ‌های استاندارد برای تنوع محصولات و نمایش دایره‌های رنگی
            </p>
          </div>

          <form onSubmit={handleAddColor} className="flex gap-2">
            <input
              type="color"
              value={newColorHex}
              onChange={(e) => setNewColorHex(e.target.value)}
              aria-label="انتخاب کد رنگ"
              className="h-10 w-11 shrink-0 cursor-pointer rounded-md border border-border-subtle bg-transparent p-1"
            />
            <input
              type="text"
              required
              placeholder="نام رنگ (مثلاً: یاسی)"
              value={newColorName}
              onChange={(e) => setNewColorName(e.target.value)}
              className={inputClass}
            />
            <button
              type="submit"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
            >
              <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
              افزودن
            </button>
          </form>

          <div className="flex flex-wrap gap-2">
            {colors.map((color) => (
              <span
                key={color.id}
                className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-canvas px-3 py-1.5 text-caption text-text-primary"
              >
                <span
                  className="size-3.5 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                />
                <span>{color.name}</span>
                <button
                  type="button"
                  onClick={() => handleDeleteColor(color.id)}
                  aria-label={`حذف رنگ ${color.name}`}
                  className="cursor-pointer text-text-muted transition-colors hover:text-danger"
                >
                  <Trash2 size={13} strokeWidth={1.75} />
                </button>
              </span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
