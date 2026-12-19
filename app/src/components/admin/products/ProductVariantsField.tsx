"use client";

import { useState } from "react";
import { Check, Plus, Trash2, X } from "lucide-react";
import { formatNumber } from "@/lib/format";

export interface WorkshopColor {
  id: string;
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: string;
  colorId: string;
  colorName: string;
  colorHex: string;
  size: string;
  stock: number;
}

// پالت اولیه کارگاه؛ بعداً از GET /api/colors در بک‌اند پر می‌شود
const INITIAL_COLORS: WorkshopColor[] = [
  { id: "c-black", name: "مشکی", hex: "#1F1F1F" },
  { id: "c-cream", name: "کرمی", hex: "#EFE6DD" },
  { id: "c-burgundy", name: "زرشکی", hex: "#7A1C4B" },
  { id: "c-nude", name: "کالباسی", hex: "#D8A7A7" },
  { id: "c-navy", name: "سرمه‌ای", hex: "#1E3A5F" },
];

const SIZES = ["65", "70", "75", "80", "85", "90", "95"];

interface Props {
  variants: ProductVariant[];
  onChange: (variants: ProductVariant[]) => void;
}

export function ProductVariantsField({ variants, onChange }: Props) {
  const [colors, setColors] = useState<WorkshopColor[]>(INITIAL_COLORS);
  const [selectedColor, setSelectedColor] = useState<WorkshopColor>(
    INITIAL_COLORS[0],
  );
  const [size, setSize] = useState<string>("75");
  const [stock, setStock] = useState<string>("5");

  // استیت برای افزودن رنگ جدید به پالت کارگاه
  const [addingColor, setAddingColor] = useState(false);
  const [newColorName, setNewColorName] = useState("");
  const [newColorHex, setNewColorHex] = useState("#C08497");

  const totalStock = variants.reduce((sum, v) => sum + v.stock, 0);

  const handleCreateColor = () => {
    const trimmed = newColorName.trim();
    if (!trimmed) return;

    const newColor: WorkshopColor = {
      id: `c-${Date.now()}`,
      name: trimmed,
      hex: newColorHex,
    };

    // TODO(backend): POST /api/colors -> ذخیره در پالت مرکزی کارگاه
    setColors((prev) => [...prev, newColor]);
    setSelectedColor(newColor);
    setNewColorName("");
    setAddingColor(false);
  };

  const handleAddVariant = () => {
    const parsedStock = Math.max(0, Number(stock) || 0);

    const existingIndex = variants.findIndex(
      (v) => v.colorId === selectedColor.id && v.size === size,
    );

    if (existingIndex !== -1) {
      const updated = [...variants];
      updated[existingIndex] = {
        ...updated[existingIndex],
        stock: parsedStock,
      };
      onChange(updated);
      return;
    }

    onChange([
      ...variants,
      {
        id: `${selectedColor.id}-${size}-${Date.now()}`,
        colorId: selectedColor.id,
        colorName: selectedColor.name,
        colorHex: selectedColor.hex,
        size,
        stock: parsedStock,
      },
    ]);
  };

  const handleRemove = (id: string) => {
    onChange(variants.filter((v) => v.id !== id));
  };

  const handleStockChange = (id: string, value: string) => {
    const parsed = Math.max(0, Number(value) || 0);
    onChange(variants.map((v) => (v.id === id ? { ...v, stock: parsed } : v)));
  };

  return (
    <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
      <div className="flex items-center justify-between border-b border-border-subtle pb-3">
        <h2 className="text-label-lg text-text-primary">
          تنوع رنگ، سایز و موجودی
        </h2>
        <span className="rounded-full bg-soft-tint px-3 py-1 text-caption text-on-soft-tint tabular-nums">
          موجودی کل: {formatNumber(totalStock)} عدد
        </span>
      </div>

      {/* انتخاب رنگ از پالت کارگاه + دکمه رنگ جدید */}
      <div className="space-y-2.5">
        <span className="block text-caption text-text-secondary">
          انتخاب رنگ ({selectedColor.name})
        </span>

        <div className="flex flex-wrap items-center gap-2">
          {colors.map((color) => {
            const active = selectedColor.id === color.id;
            return (
              <button
                key={color.id}
                type="button"
                onClick={() => setSelectedColor(color)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-caption transition-colors duration-state-change cursor-pointer ${
                  active
                    ? "border-primary bg-soft-tint text-on-soft-tint"
                    : "border-border-subtle bg-surface-canvas text-text-primary hover:border-primary"
                }`}
              >
                <span
                  className="flex size-4 items-center justify-center rounded-full border border-black/15"
                  style={{ backgroundColor: color.hex }}
                >
                  {active && (
                    <Check
                      size={10}
                      className="text-white mix-blend-difference"
                    />
                  )}
                </span>
                {color.name}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setAddingColor((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-full border border-dashed border-primary px-3 py-1.5 text-caption text-primary transition-colors duration-state-change hover:bg-soft-tint cursor-pointer"
          >
            {addingColor ? <X size={14} /> : <Plus size={14} />}
            {addingColor ? "بستن" : "رنگ جدید"}
          </button>
        </div>

        {/* فرم سریع افزودن رنگ جدید */}
        {addingColor && (
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-border-subtle bg-surface-canvas p-2.5">
            <input
              type="color"
              value={newColorHex}
              onChange={(e) => setNewColorHex(e.target.value)}
              aria-label="انتخاب کد رنگ"
              className="h-9 w-11 cursor-pointer rounded border border-border-subtle bg-transparent p-0.5"
            />
            <input
              type="text"
              placeholder="نام رنگ (مثلاً: یاسی)"
              value={newColorName}
              onChange={(e) => setNewColorName(e.target.value)}
              className="h-9 min-w-[140px] flex-1 rounded-md border border-border-subtle bg-surface-card px-3 text-body-md text-text-primary outline-none focus:border-primary"
            />
            <button
              type="button"
              onClick={handleCreateColor}
              className="h-9 rounded-md bg-primary px-3.5 text-caption text-on-primary transition-colors hover:bg-primary-hover cursor-pointer"
            >
              ثبت در پالت
            </button>
          </div>
        )}
      </div>

      {/* انتخاب سایز و موجودی + دکمه افزودن */}
      <div className="grid gap-3 sm:grid-cols-[1fr_1fr_auto] items-end">
        <div>
          <label
            htmlFor="variant-size"
            className="block text-caption text-text-secondary mb-1.5"
          >
            سایز
          </label>
          <select
            id="variant-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            className="h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3 text-body-md text-text-primary outline-none focus:border-primary"
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                سایز {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="variant-stock"
            className="block text-caption text-text-secondary mb-1.5"
          >
            موجودی این تنوع
          </label>
          <input
            id="variant-stock"
            type="number"
            min={0}
            dir="ltr"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3 text-left text-body-md text-text-primary tabular-nums outline-none focus:border-primary"
          />
        </div>

        <button
          type="button"
          onClick={handleAddVariant}
          className="inline-flex h-10 items-center justify-center gap-1.5 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint cursor-pointer"
        >
          <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
          افزودن
        </button>
      </div>

      {/* لیست تنوع‌های اضافه شده */}
      {variants.length > 0 && (
        <ul className="divide-y divide-border-subtle rounded-md border border-border-subtle">
          {variants.map((variant) => (
            <li
              key={variant.id}
              className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-body-md"
            >
              <div className="flex items-center gap-2.5">
                <span
                  className="size-4 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: variant.colorHex }}
                />
                <span className="text-text-primary">{variant.colorName}</span>
                <span className="rounded bg-surface-muted px-2 py-0.5 text-caption text-text-secondary tabular-nums">
                  سایز {variant.size}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min={0}
                  dir="ltr"
                  aria-label={`موجودی ${variant.colorName} سایز ${variant.size}`}
                  value={variant.stock}
                  onChange={(e) =>
                    handleStockChange(variant.id, e.target.value)
                  }
                  className="h-8 w-20 rounded border border-border-subtle bg-surface-canvas px-2 text-center text-body-md tabular-nums outline-none focus:border-primary"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(variant.id)}
                  aria-label="حذف تنوع"
                  className="text-text-muted transition-colors hover:text-danger cursor-pointer"
                >
                  <Trash2 size={16} strokeWidth={1.75} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
