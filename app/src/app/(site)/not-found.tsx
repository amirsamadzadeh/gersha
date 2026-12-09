import type { Metadata } from "next";
import Link from "next/link";
import { SearchX } from "lucide-react";
import { categories } from "@/data/categories";

export const metadata: Metadata = {
  title: "صفحه پیدا نشد",
};

export default function NotFound() {
  return (
    <div className="container-page py-12 lg:py-20">
      <div className="mx-auto flex max-w-lg flex-col items-center gap-5 rounded-lg border border-border-subtle bg-surface-card px-6 py-14 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-soft-tint text-primary">
          <SearchX size={28} strokeWidth={1.75} aria-hidden="true" />
        </span>

        <div className="space-y-2">
          <p className="text-caption text-text-muted tabular-nums">۴۰۴</p>
          <h1 className="text-headline-sm text-text-primary">
            صفحه‌ای که دنبالش بودید پیدا نشد
          </h1>
          <p className="text-body-md text-text-secondary">
            ممکن است آدرس اشتباه باشد یا صفحه جابه‌جا شده باشد. از لینک‌های زیر
            ادامه دهید.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-md bg-primary px-6 py-3 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
          >
            صفحه اصلی
          </Link>
          <Link
            href="/products"
            className="rounded-md border border-primary px-6 py-3 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
          >
            مشاهده محصولات
          </Link>
        </div>

        <ul className="flex flex-wrap justify-center gap-2 border-t border-border-subtle pt-5">
          {categories.map((category) => (
            <li key={category.slug}>
              <Link
                href={`/products?category=${category.slug}`}
                className="inline-flex rounded-full border border-border-subtle px-3 py-1.5 text-caption text-text-primary transition-colors duration-state-change hover:border-primary hover:text-primary"
              >
                {category.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}