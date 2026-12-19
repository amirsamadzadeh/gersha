import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, MapPin, Phone, User } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrderStatusForm } from "@/components/admin/orders/OrderStatusForm";
import { ShippingLabel } from "@/components/admin/orders/ShippingLabel";
import { getAdminOrderById, getSenderInfo } from "@/data/admin-orders";
import { formatNumber, formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "جزئیات سفارش",
};

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminOrderDetailPage({ params }: PageProps) {
  const { id } = await params;
  const [order, sender] = await Promise.all([
    getAdminOrderById(id),
    getSenderInfo(),
  ]);

  if (!order) {
    notFound();
  }

  return (
    <>
      {/* نمای صفحه در مانیتور (هنگام پرینت مخفی می‌شود) */}
      <div className="space-y-4 lg:space-y-6 print:hidden">
        <AdminPageHeader
          title={`سفارش ${order.orderCode}`}
          description={`ثبت شده در ${order.createdAt}`}
          action={
            <Link
              href="/control-panel/orders"
              className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-card px-4 py-2 text-label-lg text-text-primary transition-colors duration-state-change hover:border-primary hover:text-primary"
            >
              <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
              بازگشت به سفارش‌ها
            </Link>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          {/* ستون اصلی: اقلام سفارش و اطلاعات مشتری */}
          <div className="space-y-4 lg:col-span-8">
            {/* اقلام خریداری شده با کد محصول، رنگ و سایز */}
            <section className="rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
              <h2 className="mb-4 border-b border-border-subtle pb-3 text-label-lg text-text-primary">
                اقلام سفارش (بر اساس کد کارگاه)
              </h2>

              <ul className="divide-y divide-border-subtle">
                {order.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="size-5 shrink-0 rounded-full border border-black/15"
                        style={{ backgroundColor: item.colorHex }}
                      />
                      <div className="space-y-0.5">
                        <p className="text-label-lg text-text-primary">
                          کد{" "}
                          <span className="tabular-nums font-bold">
                            {item.productCode}
                          </span>{" "}
                          • {item.colorName} • سایز{" "}
                          <span className="tabular-nums">{item.size}</span>
                          {item.cup ? ` (کاپ ${item.cup})` : ""}
                        </p>
                        <p className="text-caption text-text-secondary tabular-nums">
                          تعداد: {formatNumber(item.quantity)} عدد ×{" "}
                          {formatPrice(item.unitPrice)}
                        </p>
                      </div>
                    </div>

                    <p className="text-label-lg text-text-primary tabular-nums">
                      {formatPrice(item.unitPrice * item.quantity)}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
                <span className="text-label-lg text-text-secondary">
                  مبلغ کل سفارش
                </span>
                <span className="text-headline-md text-text-primary tabular-nums">
                  {formatPrice(order.totalAmount)}
                </span>
              </div>
            </section>

            {/* اطلاعات مشتری و آدرس ارسال */}
            <section className="space-y-3 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
              <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
                اطلاعات گیرنده و ارسال
              </h2>

              <div className="grid gap-3 sm:grid-cols-2 text-body-md">
                <div className="flex items-center gap-2 text-text-primary">
                  <User size={16} className="text-text-muted shrink-0" />
                  <span>{order.customer.fullName}</span>
                </div>

                <div className="flex items-center gap-2 text-text-primary tabular-nums">
                  <Phone size={16} className="text-text-muted shrink-0" />
                  <span dir="ltr">{order.customer.phone}</span>
                </div>
              </div>

              <div className="flex items-start gap-2 pt-1 text-body-md text-text-primary">
                <MapPin size={16} className="mt-1 shrink-0 text-text-muted" />
                <div className="space-y-1">
                  <p>
                    {order.customer.province}، {order.customer.city}،{" "}
                    {order.customer.address}
                  </p>
                  <p className="text-caption text-text-secondary tabular-nums">
                    کد پستی: {order.customer.postalCode}
                  </p>
                </div>
              </div>
            </section>
          </div>

          {/* ستون کناری: تغییر وضعیت، کد پیگیری و چاپ */}
          <div className="lg:col-span-4">
            <OrderStatusForm
              orderId={order.id}
              initialStatus={order.status}
              initialTrackingCode={order.trackingCode}
            />
          </div>
        </div>
      </div>

      {/* لیبل پستی (فقط در حالت Print ظاهر می‌شود) */}
      <ShippingLabel order={order} sender={sender} />
    </>
  );
}
