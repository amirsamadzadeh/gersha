import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PackageSearch, Pencil, Plus, Search } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import {
  LOW_STOCK_LIMIT,
  getAdminProducts,
  isStatusFilter,
  statusFilters,
  statusLabels,
} from "@/data/admin-products";
import type { ProductStatus } from "@/data/admin-products";
import { formatNumber, formatPrice } from "@/lib/format";

export const metadata: Metadata = {
  title: "مدیریت محصول",
};

type PageProps = {
  searchParams: Promise<{ q?: string; status?: string }>;
};

const statusStyle: Record<ProductStatus, string> = {
  active: "bg-sage/10 text-sage",
  draft: "bg-surface-muted text-text-secondary",
  "out-of-stock": "bg-danger/10 text-danger",
};

// same columns for the header row and every product row (desktop)
const columns =
  "lg:grid lg:grid-cols-[minmax(0,2.5fr)_1fr_1fr_1fr_5rem] lg:items-center lg:gap-4";

export default async function AdminProductsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = params.q?.trim() ?? "";
  const status = isStatusFilter(params.status) ? params.status : "all";

  const { items, counts } = await getAdminProducts({ q, status });

  const tabHref = (key: string) => {
    const query = new URLSearchParams();
    if (q) query.set("q", q);
    if (key !== "all") query.set("status", key);
    const string = query.toString();
    return string ? `?${string}` : "?";
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="مدیریت محصول"
        description="مشاهده و مدیریت محصولات، موجودی و وضعیت انتشار"
        action={
          <Link
            href="/control-panel/products/new"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
            افزودن محصول
          </Link>
        }
      />

      {/* toolbar */}
      <div className="space-y-3 rounded-lg border border-border-subtle bg-surface-card p-3 lg:p-4">
        {/* plain GET form: no javascript needed */}
        <form role="search" className="flex gap-2">
          {status !== "all" ? (
            <input type="hidden" name="status" value={status} />
          ) : null}
          <input
            type="search"
            name="q"
            defaultValue={q}
            aria-label="جستجوی نام محصول"
            placeholder="جستجوی نام محصول"
            className="h-10 min-w-0 flex-1 rounded-md border border-border-subtle bg-surface-canvas px-4 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary"
          />
          <button
            type="submit"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint cursor-pointer"
          >
            <Search size={18} strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">جستجو</span>
          </button>
        </form>

        {/* status tabs */}
        <nav aria-label="فیلتر وضعیت">
          <ul className="flex flex-wrap gap-2">
            {statusFilters.map((filter) => {
              const active = status === filter.key;

              return (
                <li key={filter.key}>
                  <Link
                    href={tabHref(filter.key)}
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
        <section
          aria-label="لیست محصولات"
          className="overflow-hidden rounded-lg border border-border-subtle bg-surface-card"
        >
          {/* column titles (desktop) */}
          <div
            aria-hidden="true"
            className={`hidden border-b border-border-subtle px-5 py-3 text-caption text-text-secondary ${columns}`}
          >
            <span>محصول</span>
            <span>قیمت</span>
            <span>موجودی</span>
            <span>وضعیت</span>
            <span />
          </div>

          <ul className="divide-y divide-border-subtle">
            {items.map((product) => {
              const lowStock =
                product.stock > 0 && product.stock <= LOW_STOCK_LIMIT;

              return (
                <li
                  key={product.id}
                  className={`flex flex-col gap-3 p-4 lg:px-5 lg:py-3.5 ${columns}`}
                >
                  {/* product */}
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative aspect-3/4 w-12 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-surface-muted">
                      <Image
                        src={product.img}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="truncate text-label-lg text-text-primary">
                        {product.name}
                      </p>
                      <p className="text-caption text-text-secondary">
                        کاپ {product.cup} • {product.type}
                      </p>
                    </div>
                  </div>

                  {/* details: a row on mobile, grid cells on desktop */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:contents">
                    <p className="text-label-lg text-text-primary tabular-nums">
                      {formatPrice(product.price)}
                    </p>

                    <p className="text-body-md text-text-secondary tabular-nums">
                      <span className="lg:hidden">موجودی: </span>
                      {formatNumber(product.stock)}
                      {lowStock ? (
                        <span className="ms-1.5 text-caption text-danger">
                          کم‌موجودی
                        </span>
                      ) : null}
                    </p>

                    <p>
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-caption ${statusStyle[product.status]}`}
                      >
                        {statusLabels[product.status]}
                      </span>
                    </p>

                    <Link
                      href={`/control-panel/products/${product.id}/edit`}
                      className="ms-auto inline-flex items-center gap-1.5 text-label-lg text-primary transition-colors duration-state-change hover:text-primary-hover lg:ms-0"
                    >
                      <Pencil size={16} strokeWidth={1.75} aria-hidden="true" />
                      ویرایش
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      ) : (
        <div className="flex flex-col items-center gap-3 rounded-lg border border-border-subtle bg-surface-card px-6 py-14 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-soft-tint text-primary">
            <PackageSearch size={26} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <p className="text-label-lg text-text-primary">محصولی پیدا نشد</p>
          <Link
            href="/control-panel/products"
            className="text-body-md text-primary transition-colors duration-state-change hover:text-primary-hover"
          >
            پاک کردن جستجو و فیلتر
          </Link>
        </div>
      )}
    </div>
  );
}