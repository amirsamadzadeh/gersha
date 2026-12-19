"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImagePlus, Save, Trash2 } from "lucide-react";
import type { ProductStatus } from "@/data/admin-products";
import {
  ProductVariantsField,
  type ProductVariant,
} from "@/components/admin/products/ProductVariantsField";

export interface ProductFormValues {
  id?: string;
  name: string;
  price: string;
  cup: string;
  type: string;
  status: ProductStatus;
  img: string;
  description?: string;
  variants?: ProductVariant[];
}

interface ProductFormProps {
  mode: "create" | "edit";
  initialData?: ProductFormValues;
}

const inputClass =
  "h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary";

const labelClass = "block text-label-lg text-text-primary mb-1.5";

export function ProductForm({ mode, initialData }: ProductFormProps) {
  const router = useRouter();

  const [form, setForm] = useState<
    Omit<ProductFormValues, "variants"> & { variants: ProductVariant[] }
  >({
    name: initialData?.name ?? "",
    price: initialData?.price ?? "",
    cup: initialData?.cup ?? "B",
    type: initialData?.type ?? "اسفنجی",
    status: initialData?.status ?? "active",
    img: initialData?.img ?? "",
    description: initialData?.description ?? "",
    variants: initialData?.variants ?? [],
  });

  const [previewUrl, setPreviewUrl] = useState<string>(initialData?.img ?? "");
  const [submitting, setSubmitting] = useState(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setPreviewUrl(objectUrl);
    // TODO(backend): store `file` in state and send via FormData to Express
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const totalStock = form.variants.reduce((sum, v) => sum + v.stock, 0);
      const payload = {
        ...form,
        price: Number(form.price) || 0,
        stock: totalStock,
      };

      // TODO(backend): POST /api/products or PATCH /api/products/:id
      console.log(
        mode === "create" ? "Creating product:" : "Updating product:",
        payload,
      );

      router.push("/control-panel/products");
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!initialData?.id) return;
    // TODO(backend): DELETE /api/products/:id
    console.log("Deleting product:", initialData.id);
    router.push("/control-panel/products");
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-4 lg:grid-cols-12 lg:gap-6"
    >
      {/* ستون اصلی: اطلاعات محصول، قیمت و تنوع‌ها */}
      <div className="space-y-4 lg:col-span-8">
        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
            اطلاعات پایه محصول
          </h2>

          <div>
            <label htmlFor="name" className={labelClass}>
              نام محصول
            </label>
            <input
              id="name"
              type="text"
              required
              placeholder="مثلاً: سوتین اسفنجی نخی کلاسیک"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="cup" className={labelClass}>
                سایز کاپ
              </label>
              <select
                id="cup"
                value={form.cup}
                onChange={(e) => setForm({ ...form, cup: e.target.value })}
                className={inputClass}
              >
                <option value="A">کاپ A</option>
                <option value="B">کاپ B</option>
                <option value="C">کاپ C</option>
                <option value="D">کاپ D</option>
                <option value="DD">کاپ DD</option>
              </select>
            </div>

            <div>
              <label htmlFor="type" className={labelClass}>
                نوع محصول
              </label>
              <select
                id="type"
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className={inputClass}
              >
                <option value="اسفنجی">اسفنجی</option>
                <option value="نخی">نخی</option>
                <option value="گیپور">گیپور</option>
                <option value="ورزشی">ورزشی</option>
                <option value="ست">ست</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="description" className={labelClass}>
              توضیحات محصول
            </label>
            <textarea
              id="description"
              rows={4}
              placeholder="جنس پارچه، نکات شست‌وشو و ویژگی‌های محصول..."
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="w-full rounded-md border border-border-subtle bg-surface-canvas p-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary"
            />
          </div>
        </section>

        {/* قیمت‌گذاری */}
        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
            قیمت‌گذاری
          </h2>

          <div>
            <label htmlFor="price" className={labelClass}>
              قیمت (تومان)
            </label>
            <input
              id="price"
              type="number"
              min={0}
              required
              dir="ltr"
              placeholder="480000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className={`${inputClass} text-left tabular-nums`}
            />
          </div>
        </section>

        {/* تنوع رنگ، سایز و موجودی */}
        <ProductVariantsField
          variants={form.variants}
          onChange={(variants) => setForm({ ...form, variants })}
        />
      </div>

      {/* ستون کناری: وضعیت و تصویر */}
      <div className="space-y-4 lg:col-span-4">
        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
            وضعیت انتشار
          </h2>

          <div>
            <label htmlFor="status" className={labelClass}>
              وضعیت نمایش در فروشگاه
            </label>
            <select
              id="status"
              value={form.status}
              onChange={(e) =>
                setForm({ ...form, status: e.target.value as ProductStatus })
              }
              className={inputClass}
            >
              <option value="active">فعال (منتشر شده)</option>
              <option value="draft">پیش‌نویس</option>
              <option value="out-of-stock">ناموجود</option>
            </select>
          </div>
        </section>

        <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
          <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
            تصویر محصول
          </h2>

          <div className="relative flex aspect-3/4 w-full items-center justify-center overflow-hidden rounded-md border border-dashed border-border-subtle bg-surface-muted">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="پیش‌نمایش محصول"
                fill
                className="object-cover"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 p-4 text-center text-text-muted">
                <ImagePlus size={28} strokeWidth={1.5} aria-hidden="true" />
                <span className="text-caption">نسبت تصویر پیشنهادی ۳ به ۴</span>
              </div>
            )}
          </div>

          <label className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-primary text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint">
            <ImagePlus size={18} strokeWidth={1.75} aria-hidden="true" />
            انتخاب تصویر
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
          </label>
        </section>

        {/* دکمه‌های عملیات */}
        <div className="flex flex-col gap-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-5 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:opacity-60"
          >
            <Save size={18} strokeWidth={1.75} aria-hidden="true" />
            {submitting
              ? "در حال ذخیره..."
              : mode === "create"
                ? "ثبت محصول"
                : "ذخیره تغییرات"}
          </button>

          <Link
            href="/control-panel/products"
            className="inline-flex h-10 w-full items-center justify-center rounded-md border border-border-subtle bg-surface-card text-label-lg text-text-secondary transition-colors duration-state-change hover:border-primary hover:text-primary"
          >
            انصراف
          </Link>

          {mode === "edit" && (
            <button
              type="button"
              onClick={handleDelete}
              className="mt-2 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-danger/30 text-label-lg text-danger transition-colors duration-state-change hover:bg-danger/10"
            >
              <Trash2 size={16} strokeWidth={1.75} aria-hidden="true" />
              حذف محصول
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
