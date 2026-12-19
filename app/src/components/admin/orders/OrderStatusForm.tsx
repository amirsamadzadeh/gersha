"use client";

import { useState, type FormEvent } from "react";
import { Printer, Save } from "lucide-react";
import { orderStatusLabels, type OrderStatus } from "@/data/admin-orders";

interface Props {
  orderId: string;
  initialStatus: OrderStatus;
  initialTrackingCode?: string;
}

export function OrderStatusForm({
  orderId,
  initialStatus,
  initialTrackingCode = "",
}: Props) {
  const [status, setStatus] = useState<OrderStatus>(initialStatus);
  const [trackingCode, setTrackingCode] = useState(initialTrackingCode);
  const [saving, setSaving] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSavedMessage(false);

    try {
      // TODO(backend): PATCH /api/orders/:id { status, trackingCode }
      console.log("Updating order:", { orderId, status, trackingCode });
      setSavedMessage(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6"
      >
        <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
          وضعیت سفارش و کد پیگیری
        </h2>

        <div>
          <label
            htmlFor="order-status"
            className="mb-1.5 block text-caption text-text-secondary"
          >
            وضعیت فعلی
          </label>
          <select
            id="order-status"
            value={status}
            onChange={(e) => setStatus(e.target.value as OrderStatus)}
            className="h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3 text-body-md text-text-primary outline-none focus:border-primary"
          >
            {(Object.keys(orderStatusLabels) as OrderStatus[]).map((key) => (
              <option key={key} value={key}>
                {orderStatusLabels[key]}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="tracking-code"
            className="mb-1.5 block text-caption text-text-secondary"
          >
            کد پیگیری پستی (نمایش در پنل مشتری)
          </label>
          <input
            id="tracking-code"
            type="text"
            dir="ltr"
            placeholder="مثلاً: 98456123000145879652"
            value={trackingCode}
            onChange={(e) => setTrackingCode(e.target.value)}
            className="h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3 text-left text-body-md text-text-primary tabular-nums outline-none placeholder:text-text-muted focus:border-primary"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-primary px-4 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:opacity-60"
        >
          <Save size={18} strokeWidth={1.75} aria-hidden="true" />
          {saving ? "در حال ذخیره..." : "ذخیره وضعیت"}
        </button>

        {savedMessage && (
          <p className="text-center text-caption text-sage">
            تغییرات با موفقیت ثبت شد.
          </p>
        )}
      </form>

      {/* دکمه چاپ برچسب پستی */}
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-primary bg-surface-card px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
      >
        <Printer size={18} strokeWidth={1.75} aria-hidden="true" />
        چاپ آدرس‌ها (لیبل پستی)
      </button>
    </div>
  );
}
