"use client";

import Image from "next/image";
import { toast } from "sonner";
import { Minus, Plus, Trash2 } from "lucide-react";

import { useCartStore } from "@/store/cart";
import type { CartItem } from "@/store/cart";

import { formatNumber, formatPrice } from "@/lib/format";

function Stepper({ item }: { item: CartItem }) {
  const increaseQuantity = useCartStore((state) => state.increaseQuantity);

  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);

  const handleIncrease = () => {
    const increased = increaseQuantity(item.variantId, item.stock);

    if (!increased) {
      toast.error("موجودی کافی نیست");
    }
  };

  const handleDecrease = () => {
    decreaseQuantity(item.variantId);

    if (item.quantity === 1) {
      toast("از سبد خرید حذف شد");
    }
  };

  const button =
    "grid size-9 place-items-center text-primary transition-colors duration-state-change cursor-pointer disabled:cursor-not-allowed disabled:text-text-muted";

  return (
    <div className="inline-flex h-9 items-center rounded-md border border-border-subtle">
      <button
        type="button"
        onClick={handleIncrease}
        disabled={item.quantity >= item.stock}
        aria-label="افزودن یک عدد"
        className={button}
      >
        <Plus size={16} strokeWidth={1.75} />
      </button>

      <span
        aria-live="polite"
        className="min-w-8 text-center text-label-lg text-text-primary tabular-nums"
      >
        {formatNumber(item.quantity)}
      </span>

      <button
        type="button"
        onClick={handleDecrease}
        aria-label={item.quantity === 1 ? "حذف از سبد خرید" : "کم کردن یک عدد"}
        className={button}
      >
        {item.quantity === 1 ? (
          <Trash2 size={16} strokeWidth={1.75} />
        ) : (
          <Minus size={16} strokeWidth={1.75} />
        )}
      </button>
    </div>
  );
}

export function CartItems() {
  const items = useCartStore((state) => state.items);

  return (
    <ul className="divide-y divide-border-subtle">
      {items.map((item) => (
        <li
          key={item.variantId}
          className="flex gap-3 py-4 first:pt-0 last:pb-0"
        >
          <div className="relative block aspect-3/4 w-20 shrink-0 overflow-hidden rounded-md border border-border-subtle bg-surface-muted">
            <Image
              src={item.image}
              alt="تصویر محصول"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
            <div className="space-y-1.5">
              <h3 className="truncate text-label-lg text-text-primary">
                محصول
              </h3>

              <p className="text-caption text-text-secondary">
                شناسه واریانت: {item.variantId}
              </p>

              <p className="text-caption text-text-secondary">
                قیمت واحد: {formatPrice(Number(item.price))}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <Stepper item={item} />

              <p className="text-price text-text-primary tabular-nums">
                {formatPrice(Number(item.price) * item.quantity)}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
