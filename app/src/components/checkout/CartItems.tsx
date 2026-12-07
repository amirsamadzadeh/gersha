"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { Minus, Plus, Trash2 } from "lucide-react";
import { cartStore } from "@/lib/cart-store";
import type { CartItem } from "@/lib/cart-store";
import { formatNumber, formatPrice } from "@/lib/format";

function Stepper({ item }: { item: CartItem }) {
  const set = (qty: number) => {
    cartStore.setQty(item, qty);
    if (qty === 0) toast("از سبد خرید حذف شد");
  };

  const button =
    "grid size-9 place-items-center text-primary transition-colors duration-state-change cursor-pointer disabled:cursor-not-allowed disabled:text-text-muted";

  return (
    <div className="inline-flex h-9 items-center rounded-md border border-border-subtle">
      <button
        type="button"
        onClick={() => set(item.qty + 1)}
        disabled={item.qty >= item.maxQty}
        aria-label="افزودن یک عدد"
        className={button}
      >
        <Plus size={16} strokeWidth={1.75} />
      </button>

      <span
        aria-live="polite"
        className="min-w-8 text-center text-label-lg text-text-primary tabular-nums"
      >
        {formatNumber(item.qty)}
      </span>

      <button
        type="button"
        onClick={() => set(item.qty - 1)}
        aria-label={item.qty === 1 ? "حذف از سبد خرید" : "کم کردن یک عدد"}
        className={button}
      >
        {item.qty === 1 ? (
          <Trash2 size={16} strokeWidth={1.75} />
        ) : (
          <Minus size={16} strokeWidth={1.75} />
        )}
      </button>
    </div>
  );
}

export function CartItems({ items }: { items: CartItem[] }) {
  return (
    <ul className="divide-y divide-border-subtle">
      {items.map((item) => (
        <li key={item.key} className="flex gap-3 py-4 first:pt-0 last:pb-0">
          <Link
            href={`/products/${item.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="relative block aspect-3/4 w-20 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-surface-muted"
          >
            <Image
              src={item.img}
              alt=""
              fill
              sizes="80px"
              className="object-cover"
            />
          </Link>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <h3 className="truncate text-label-lg text-text-primary">
                <Link
                  href={`/products/${item.slug}`}
                  className="transition-colors duration-state-change hover:text-primary"
                >
                  {item.name}
                </Link>
              </h3>
              <p className="text-caption text-text-secondary">
                کاپ {item.cup} • {item.type} · رنگ {item.colorName} · سایز{" "}
                {formatNumber(Number(item.size))}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Stepper item={item} />
              <p className="text-price text-text-primary tabular-nums">
                {formatPrice(item.price * item.qty)}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}