"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Megaphone, Plus, Save, Tag, Trash2 } from "lucide-react";
import type {
  AdminDiscountsData,
  AnnouncementBarConfig,
  DiscountCodeItem,
  DiscountType,
} from "@/data/admin-discounts";
import { formatNumber, formatPrice } from "@/lib/format";

interface Props {
  initialData: AdminDiscountsData;
}

const inputClass =
  "h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary";

const labelClass = "block text-caption text-text-secondary mb-1.5";

const tonePreviewClass: Record<AnnouncementBarConfig["tone"], string> = {
  primary: "bg-primary text-on-primary",
  snapppay: "bg-snapppay-bg text-on-snapppay-bg",
  dark: "bg-neutral-900 text-white",
};

export function DiscountsManager({ initialData }: Props) {
  const [announcement, setAnnouncement] = useState<AnnouncementBarConfig>(
    initialData.announcement,
  );
  const [discounts, setDiscounts] = useState<DiscountCodeItem[]>(
    initialData.discounts,
  );

  // فرم ساخت کد تخفیف جدید
  const [code, setCode] = useState("");
  const [type, setType] = useState<DiscountType>("percent");
  const [value, setValue] = useState("");
  const [minOrderAmount, setMinOrderAmount] = useState("0");
  const [maxUses, setMaxUses] = useState("");
  const [expiresAt, setExpiresAt] = useState("");

  const [feedback, setFeedback] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleSaveAnnouncement = (e: FormEvent) => {
    e.preventDefault();
    // TODO(backend): PATCH /api/announcement
    console.log("Saving announcement bar:", announcement);
    showFeedback("تنظیمات نوار اطلاع‌رسانی بالای سایت ذخیره شد.");
  };

  const handleAddDiscount = (e: FormEvent) => {
    e.preventDefault();
    const cleanCode = code.trim().toUpperCase();
    const numericValue = Number(value) || 0;
    if (!cleanCode || numericValue <= 0) return;

    const newItem: DiscountCodeItem = {
      id: `d-${Date.now()}`,
      code: cleanCode,
      type,
      value: numericValue,
      minOrderAmount: Math.max(0, Number(minOrderAmount) || 0),
      usedCount: 0,
      maxUses: maxUses ? Number(maxUses) : undefined,
      expiresAt: expiresAt.trim() || undefined,
      active: true,
    };

    // TODO(backend): POST /api/discounts
    setDiscounts((prev) => [newItem, ...prev]);
    setCode("");
    setValue("");
    setMinOrderAmount("0");
    setMaxUses("");
    setExpiresAt("");
    showFeedback(`کد تخفیف ${cleanCode} با موفقیت ساخته شد.`);
  };

  const handleToggleDiscount = (id: string) => {
    // TODO(backend): PATCH /api/discounts/:id/toggle
    setDiscounts((prev) =>
      prev.map((d) => (d.id === id ? { ...d, active: !d.active } : d)),
    );
  };

  const handleDeleteDiscount = (id: string) => {
    // TODO(backend): DELETE /api/discounts/:id
    setDiscounts((prev) => prev.filter((d) => d.id !== id));
  };

  return (
    <div className="space-y-6">
      {feedback && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-sage/30 bg-sage/10 px-4 py-3 text-body-md text-sage"
        >
          <CheckCircle2 size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      {/* بخش ۱: نوار اطلاع‌رسانی بالای نوبار */}
      <form
        onSubmit={handleSaveAnnouncement}
        className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2">
            <Megaphone size={18} className="text-primary" aria-hidden="true" />
            <h2 className="text-label-lg text-text-primary">
              نوار اطلاع‌رسانی بالای نوبار
            </h2>
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-caption text-text-primary">
            <input
              type="checkbox"
              checked={announcement.enabled}
              onChange={(e) =>
                setAnnouncement({ ...announcement, enabled: e.target.checked })
              }
              className="size-4 accent-primary"
            />
            نمایش در سایت اصلی
          </label>
        </div>

        {/* پیش‌نمایش زنده نوار */}
        <div className="space-y-1.5">
          <span className="block text-caption text-text-secondary">
            پیش‌نمایش زنده:
          </span>
          <div
            className={`flex flex-wrap items-center justify-center gap-2 rounded-md px-4 py-2.5 text-center text-caption transition-opacity ${
              tonePreviewClass[announcement.tone]
            } ${announcement.enabled ? "opacity-100" : "opacity-45"}`}
          >
            <span>
              {announcement.text ||
                "متن اطلاع‌رسانی اینجا نمایش داده می‌شود..."}
            </span>
            {announcement.linkLabel && (
              <span className="underline underline-offset-4 font-semibold">
                {announcement.linkLabel}
              </span>
            )}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <label htmlFor="ann-text" className={labelClass}>
              متن نوار
            </label>
            <input
              id="ann-text"
              type="text"
              required
              placeholder="مثلاً: تخفیف ۲۰٪ شب یلدا با کد YALDA20"
              value={announcement.text}
              onChange={(e) =>
                setAnnouncement({ ...announcement, text: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="ann-tone" className={labelClass}>
              رنگ نوار
            </label>
            <select
              id="ann-tone"
              value={announcement.tone}
              onChange={(e) =>
                setAnnouncement({
                  ...announcement,
                  tone: e.target.value as AnnouncementBarConfig["tone"],
                })
              }
              className={inputClass}
            >
              <option value="primary">رنگ اصلی برند</option>
              <option value="snapppay">آبی (اسنپ‌پی)</option>
              <option value="dark">مشکی</option>
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="ann-link-label" className={labelClass}>
              متن لینک (اختیاری)
            </label>
            <input
              id="ann-link-label"
              type="text"
              placeholder="مثلاً: خرید کنید"
              value={announcement.linkLabel ?? ""}
              onChange={(e) =>
                setAnnouncement({ ...announcement, linkLabel: e.target.value })
              }
              className={inputClass}
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="ann-link-href" className={labelClass}>
              مسیر لینک
            </label>
            <input
              id="ann-link-href"
              type="text"
              dir="ltr"
              placeholder="/products"
              value={announcement.linkHref ?? ""}
              onChange={(e) =>
                setAnnouncement({ ...announcement, linkHref: e.target.value })
              }
              className={`${inputClass} text-left`}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md bg-primary px-5 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            <Save size={16} strokeWidth={1.75} aria-hidden="true" />
            ذخیره نوار اطلاع‌رسانی
          </button>
        </div>
      </form>

      {/* بخش ۲: ساخت و مدیریت کدهای تخفیف */}
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        {/* فرم ساخت کد جدید */}
        <form
          onSubmit={handleAddDiscount}
          className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:col-span-4 lg:p-6 h-fit"
        >
          <div className="flex items-center gap-2 border-b border-border-subtle pb-3">
            <Tag size={18} className="text-primary" aria-hidden="true" />
            <h2 className="text-label-lg text-text-primary">
              ایجاد کد تخفیف جدید
            </h2>
          </div>

          <div>
            <label htmlFor="disc-code" className={labelClass}>
              کد تخفیف (انگلیسی)
            </label>
            <input
              id="disc-code"
              type="text"
              dir="ltr"
              required
              placeholder="YALDA20"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              className={`${inputClass} text-left uppercase`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="disc-type" className={labelClass}>
                نوع تخفیف
              </label>
              <select
                id="disc-type"
                value={type}
                onChange={(e) => setType(e.target.value as DiscountType)}
                className={inputClass}
              >
                <option value="percent">درصدی (٪)</option>
                <option value="fixed">مبلغ ثابت (تومان)</option>
              </select>
            </div>

            <div>
              <label htmlFor="disc-value" className={labelClass}>
                مقدار {type === "percent" ? "(٪)" : "(تومان)"}
              </label>
              <input
                id="disc-value"
                type="number"
                min={1}
                max={type === "percent" ? 100 : undefined}
                dir="ltr"
                required
                placeholder={type === "percent" ? "20" : "100000"}
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={`${inputClass} text-left tabular-nums`}
              />
            </div>
          </div>

          <div>
            <label htmlFor="disc-min" className={labelClass}>
              حداقل مبلغ سبد خرید (تومان)
            </label>
            <input
              id="disc-min"
              type="number"
              min={0}
              dir="ltr"
              value={minOrderAmount}
              onChange={(e) => setMinOrderAmount(e.target.value)}
              className={`${inputClass} text-left tabular-nums`}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="disc-max" className={labelClass}>
                سقف استفاده (اختیاری)
              </label>
              <input
                id="disc-max"
                type="number"
                min={1}
                dir="ltr"
                placeholder="نامحدود"
                value={maxUses}
                onChange={(e) => setMaxUses(e.target.value)}
                className={`${inputClass} text-left tabular-nums`}
              />
            </div>

            <div>
              <label htmlFor="disc-exp" className={labelClass}>
                تاریخ انقضا
              </label>
              <input
                id="disc-exp"
                type="text"
                dir="ltr"
                placeholder="1405/10/01"
                value={expiresAt}
                onChange={(e) => setExpiresAt(e.target.value)}
                className={`${inputClass} text-left tabular-nums`}
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
            ساخت کد تخفیف
          </button>
        </form>

        {/* لیست کدهای تخفیف */}
        <section className="overflow-hidden rounded-lg border border-border-subtle bg-surface-card lg:col-span-8 h-fit">
          <div className="border-b border-border-subtle px-5 py-3.5">
            <h2 className="text-label-lg text-text-primary">
              کدهای تخفیف ثبت‌شده ({formatNumber(discounts.length)})
            </h2>
          </div>

          <ul className="divide-y divide-border-subtle">
            {discounts.map((item) => (
              <li
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      dir="ltr"
                      className="rounded bg-soft-tint px-2.5 py-0.5 text-label-lg font-bold text-on-soft-tint"
                    >
                      {item.code}
                    </span>
                    <span className="text-body-md text-text-primary tabular-nums">
                      {item.type === "percent"
                        ? `${formatNumber(item.value)}٪ تخفیف`
                        : `${formatPrice(item.value)} تخفیف`}
                    </span>
                  </div>
                  <p className="text-caption text-text-secondary tabular-nums">
                    حداقل خرید:{" "}
                    {item.minOrderAmount > 0
                      ? formatPrice(item.minOrderAmount)
                      : "ندارد"}{" "}
                    • استفاده: {formatNumber(item.usedCount)}
                    {item.maxUses ? ` از ${formatNumber(item.maxUses)}` : ""}
                    {item.expiresAt ? ` • انقضا: ${item.expiresAt}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleToggleDiscount(item.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-caption transition-colors ${
                      item.active
                        ? "bg-sage/10 text-sage hover:bg-sage/20"
                        : "bg-surface-muted text-text-secondary hover:bg-border-subtle"
                    }`}
                  >
                    {item.active ? "فعال" : "غیرفعال"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteDiscount(item.id)}
                    aria-label={`حذف کد ${item.code}`}
                    className="cursor-pointer text-text-muted transition-colors hover:text-danger"
                  >
                    <Trash2 size={16} strokeWidth={1.75} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
