import type { ReactNode } from "react";
import { formatNumber, formatPrice } from "@/lib/format";

type OrderSummaryProps = {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  action: ReactNode;
};

export function OrderSummary({
  itemCount,
  subtotal,
  discount,
  shipping,
  total,
  action,
}: OrderSummaryProps) {
  return (
    <section
      aria-label="خلاصه سفارش"
      className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5"
    >
      <dl className="space-y-3 text-body-md">
        <div className="flex items-center justify-between gap-3 text-text-secondary">
          <dt>جمع کل کالاها ({formatNumber(itemCount)})</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>

        {discount > 0 ? (
          <div className="flex items-center justify-between gap-3 text-sage">
            <dt>تخفیف</dt>
            <dd className="tabular-nums">{formatPrice(discount)}</dd>
          </div>
        ) : null}

        <div className="flex items-center justify-between gap-3 text-text-secondary">
          <dt>هزینه ارسال</dt>
          <dd className="tabular-nums">
            {shipping === 0 ? "رایگان" : formatPrice(shipping)}
          </dd>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-3 text-text-primary">
          <dt className="text-label-lg">مبلغ قابل پرداخت</dt>
          <dd className="text-price tabular-nums">{formatPrice(total)}</dd>
        </div>
      </dl>

      {action}
    </section>
  );
}