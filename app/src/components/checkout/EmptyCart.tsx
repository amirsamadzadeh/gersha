import Link from "next/link";
import { ShoppingBag } from "lucide-react";

export function EmptyCart() {
  return (
    <div className="container-page py-12 lg:py-20">
      <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-lg border border-border-subtle bg-surface-card px-6 py-14 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-soft-tint text-primary">
          <ShoppingBag size={28} strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="space-y-1">
          <h1 className="text-headline-sm text-text-primary">
            سبد خرید شما خالی است
          </h1>
          <p className="text-body-md text-text-secondary">
            محصولات گرشا را ببینید و مدل مورد علاقه‌تان را انتخاب کنید.
          </p>
        </div>
        <Link
          href="/products"
          className="rounded-md bg-primary px-6 py-3 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
        >
          مشاهده محصولات
        </Link>
      </div>
    </div>
  );
}