import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SearchX } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pagination } from "@/components/shop/Pagination";
import { ProductCard } from "@/components/shop/ProductCard";
import { ProductsShell } from "@/components/shop/ProductsShell";
import { categories } from "@/data/categories";
import { getProducts } from "@/data/catalog";
import { formatNumber } from "@/lib/format";
import {
  activeFilterCount,
  filtersToQuery,
  parseFilters,
} from "@/lib/product-filters";
import type { RawParams } from "@/lib/product-filters";

type ProductsPageProps = {
  searchParams: Promise<RawParams>;
};

export async function generateMetadata({
  searchParams,
}: ProductsPageProps): Promise<Metadata> {
  const filters = parseFilters(await searchParams);
  const category = categories.find((item) => item.slug === filters.category);

  // filtered or sorted urls are duplicates of the main list, keep them out of google
  const isFiltered =
    activeFilterCount(filters) > 0 ||
    filters.search !== null ||
    filters.sort !== "newest";

  const basePath = category
    ? `/products?category=${category.slug}`
    : "/products";
  const canonical =
    filters.page > 1
      ? `${basePath}${category ? "&" : "?"}page=${filters.page}`
      : basePath;

  const title = category ? `خرید ${category.title}` : "همه محصولات";

  return {
    title:
      filters.page > 1
        ? `${title} - صفحه ${filters.page.toLocaleString("fa-IR")}`
        : title,
    description:
      "سوتین و نیم‌تنه‌های تخصصی گرشا با امکان فیلتر بر اساس کاپ، سایز، رنگ و قیمت. خرید قسطی با اسنپ‌پی و ارسال محرمانه.",
    alternates: { canonical },
    robots: isFiltered ? { index: false, follow: true } : undefined,
  };
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const filters = parseFilters(await searchParams);
  const { items, total, page, totalPages } = await getProducts(filters);

  // ?page=999 is not a real page
  if (page > totalPages) notFound();

  const category = categories.find((item) => item.slug === filters.category);

  const hrefForPage = (target: number) => {
    const query = filtersToQuery({ ...filters, page: target });
    return query ? `/products?${query}` : "/products";
  };

  return (
    <div className="container-page space-y-5 py-6 lg:space-y-6 lg:py-8">
      <Breadcrumbs
        items={[
          { title: "صفحه اصلی", href: "/" },
          { title: "محصولات", href: category ? "/products" : undefined },
          ...(category ? [{ title: category.title }] : []),
        ]}
      />

      {/* title */}
      <header className="space-y-1">
        <h1 className="text-headline-md text-text-primary">
          {category?.title ?? "محصولات گرشا"}
        </h1>
        <p className="text-body-md text-text-secondary">
          {formatNumber(total)} محصول
          {totalPages > 1
            ? ` · صفحه ${formatNumber(page)} از ${formatNumber(totalPages)}`
            : ""}
        </p>
      </header>

      <ProductsShell filters={filters} categoryTitle={category?.title}>
        {items.length > 0 ? (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {items.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>

            <Pagination
              page={page}
              totalPages={totalPages}
              hrefForPage={hrefForPage}
            />
          </>
        ) : (
          /* empty state */
          <div className="flex flex-col items-center gap-4 rounded-lg border border-border-subtle bg-surface-card px-6 py-16 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-soft-tint text-primary">
              <SearchX size={28} strokeWidth={1.75} />
            </span>
            <div className="space-y-1">
              <h2 className="text-headline-sm text-text-primary">
                محصولی با این فیلترها پیدا نشد
              </h2>
              <p className="text-body-md text-text-secondary">
                چند فیلتر را بردارید یا همه محصولات را ببینید.
              </p>
            </div>
            <Link
              href="/products"
              className="rounded-md bg-primary px-6 py-3 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
            >
              مشاهده همه محصولات
            </Link>
          </div>
        )}
      </ProductsShell>
    </div>
  );
}