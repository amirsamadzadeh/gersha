import type { Metadata } from "next";
import Link from "next/link";
import { Eye, PackageSearch, Search } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Pagination } from "@/components/shop/Pagination";
import {
  getAdminOrders,
  isOrderStatusFilter,
  orderStatusFilters,
  orderStatusLabels,
  type OrderStatus,
} from "@/data/admin-orders";
import { formatNumber, formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "سفارش‌ها و پرینت",
};

type PageProps = {
  searchParams: Promise<{ q?: string; status?: string; page?: string }>;
};

const statusStyle: Record<OrderStatus, string> = {
  pending: "bg-soft-tint text-on-soft-tint",
  preparing: "bg-snapppay-bg text-on-snapppay-bg",
  shipped: "bg-sage/10 text-sage",
  cancelled: "bg-danger/10 text-danger",
};

const columns =
  "lg:grid lg:grid-cols-[1fr_1.4fr_1fr_1fr_1fr_5.5rem] lg:items-center lg:gap-4";

export default async function AdminOrdersPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = isOrderStatusFilter(params.status) ? params.status : "all";
  const pageParam = Number(params.page) || 1;

  const { items, counts, page, totalPages } = await getAdminOrders({
    q,
    status,
    page: pageParam,
  });

  const buildHref = (next: { status?: string; page?: number }) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    const targetStatus = next.status ?? status;
    if (targetStatus !== "all") query.set("status", targetStatus);
    if (next.page && next.page > 1) query.set("page", String(next.page));
    const str = query.toString();
    return str ? `/control-panel/orders?${str}` : "/control-panel/orders";
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="سفارش‌ها و پرینت"
        description="جستجو، تغییر وضعیت ارسال و چاپ برچسب پستی سفارش‌ها"
      />

      {/* toolbar */}
      <div className="space-y-3 rounded-lg border border-border-subtle bg-surface-card p-3 lg:p-4">
        <form role="search" className="flex gap-2">
          {status !== "all" ? (
            <input type="hidden" name="status" value={status} />
          ) : null}
          <input
            type="search"
            name="q"
            defaultValue={q}
            aria-label="جستجوی سفارش"
            placeholder="جستجو با کد سفارش، نام مشتری، موبایل یا کد پیگیری..."
            className="h-10 min-w-0 flex-1 rounded-md border border-border-subtle bg-surface-canvas px-4 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary"
          />
          <button
            type="submit"
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
          >
            <Search size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">جستجو</span>
          </button>
        </form>

        {/* status tabs */}
        <nav aria-label="فیلتر وضعیت سفارش">
          <ul className="flex flex-wrap gap-2">
            {orderStatusFilters.map((filter) => {
              const active = status === filter.key;
              return (
                <li key={filter.key}>
                  <Link
                    href={buildHref({ status: filter.key, page: 1 })}
                    aria-current={active ? "true" : undefined}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-caption transition-colors duration-state-change ${
                      active
                        ? "border-primary bg-soft-tint text-on-soft-tint"
                        : "border-border-subtle text-text-primary hover:border-primary"
                    }`}
                  >
                    {filter.title}
                    <span className="tabular-nums text-text-secondary">
                      {formatNumber(counts[filter.key])}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* list */}
      {items.length > 0 ? (
        <>
          <section
            aria-label="لیست سفارش‌ها"
            className="overflow-hidden rounded-lg border border-border-subtle bg-surface-card"
          >
            <div
              aria-hidden="true"
              className={`hidden border-b border-border-subtle px-5 py-3 text-caption text-text-secondary ${columns}`}
            >
              <span>کد سفارش</span>
              <span>مشتری</span>
              <span>مبلغ کل</span>
              <span>پرداخت</span>
              <span>وضعیت</span>
              <span />
            </div>

            <ul className="divide-y divide-border-subtle">
              {items.map((order) => (
                <li
                  key={order.id}
                  className={`flex flex-col gap-3 p-4 lg:px-5 lg:py-3.5 ${columns}`}
                >
                  <div className="space-y-0.5">
                    <p
                      className="text-label-lg text-text-primary tabular-nums"
                      dir="ltr"
                    >
                      {order.orderCode}
                    </p>
                    <p className="text-caption text-text-secondary tabular-nums">
                      {order.createdAt}
                    </p>
                  </div>

                  <div className="min-w-0 space-y-0.5">
                    <p className="truncate text-label-lg text-text-primary">
                      {order.customer.fullName}
                    </p>
                    <p className="text-caption text-text-secondary tabular-nums">
                      {order.customer.city} • {order.customer.phone}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:contents">
                    <p className="text-label-lg text-text-primary tabular-nums">
                      {formatPrice(order.totalAmount)}
                    </p>

                    <p className="text-caption text-text-secondary">
                      {order.paymentMethod === "snapppay"
                        ? "اسنپ‌پی (۴ قسط)"
                        : "درگاه بانکی"}
                    </p>

                    <p>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-caption ${statusStyle[order.status]}`}
                      >
                        {orderStatusLabels[order.status]}
                      </span>
                    </p>

                    <Link
                      href={`/control-panel/orders/${order.id}`}
                      className="ms-auto inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors duration-state-change hover:text-primary-hover lg:ms-0"
                    >
                      <Eye size={16} strokeWidth={1.75} aria-hidden="true" />
                      جزئیات
                    </Link>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <Pagination
            page={page}
            totalPages={totalPages}
            hrefForPage={(p) => buildHref({ page: p })}
          />
        </>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-border-subtle bg-surface-card px-6 py-14 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-soft-tint text-primary">
            <PackageSearch size={26} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="text-label-lg text-text-primary">سفارشی پیدا نشد</p>
          <Link
            href="/control-panel/orders"
            className="text-body-md text-primary transition-colors duration-state-change hover:text-primary-hover"
          >
            پاک کردن جستجو و فیلتر
          </Link>
        </div>
      )}
    </div>
  );
}
