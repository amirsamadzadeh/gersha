import Image from "next/image";
import Link from "next/link";
import { ColorDot } from "@/components/ui/ColorDot";
import type { CatalogProduct } from "@/data/catalog";
import {
  INSTALLMENT_COUNT,
  formatInstallment,
  formatNumber,
  formatPrice,
} from "@/lib/format";

type ProductCardProps = {
  product: CatalogProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group relative flex h-full flex-col rounded-lg border border-border-subtle bg-surface-card p-3 transition-colors duration-state-change hover:border-primary sm:p-4">
      {/* image and badge */}
      <div className="relative aspect-3/4 w-full overflow-hidden rounded-md bg-surface-muted">
        <Image
          src={product.img}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
          className={`object-cover transition-transform duration-surface-enter group-hover:scale-[1.03] ${product.inStock ? "" : "opacity-50"}`}
        />
        <span className="absolute inset-s-2 top-2 rounded-full border border-border-subtle bg-surface-card/95 px-2.5 py-0.5 text-caption text-text-primary">
          کاپ {product.cup}
          <span className="hidden sm:inline"> • {product.type}</span>
        </span>
      </div>

      {/* colors and stock */}
      <div className="mt-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          {product.colors.map((color) => (
            <ColorDot key={color} swatch={color} />
          ))}
        </div>
        <span
          className={`text-caption ${product.inStock ? "hidden text-sage sm:inline" : "text-out-of-stock"}`}
        >
          {product.inStock ? "موجود" : "ناموجود"}
        </span>
      </div>

      {/* name and price */}
      <div className="mt-2 space-y-1">
        <h3 className="truncate text-label-lg text-text-primary">
          {/* stretched link: the whole card opens the product page */}
          <Link
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-price text-text-primary tabular-nums">
          {formatPrice(product.price)}
        </p>
      </div>

      {/* installment and action */}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle pt-3">
        <span className="inline-flex w-full items-center justify-center rounded-full bg-snapppay-bg px-2.5 py-1 text-caption text-on-snapppay-bg tabular-nums sm:w-auto">
          <span className="sm:hidden">
            {formatNumber(INSTALLMENT_COUNT)} قسط اسنپ‌پی
          </span>
          <span className="hidden sm:inline">
            {formatInstallment(product.price)}
          </span>
        </span>

        <span
          aria-hidden="true"
          className={`hidden rounded-md px-4 py-2 text-caption transition-colors duration-state-change sm:inline-flex ${product.inStock ? "bg-primary text-on-primary group-hover:bg-primary-hover" : "bg-surface-muted text-text-secondary"}`}
        >
          {product.inStock ? "انتخاب سایز" : "مشاهده"}
        </span>
      </div>
    </article>
  );
}