"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  Loader2,
  Minus,
  Plus,
  Ruler,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ColorDot } from "@/components/ui/ColorDot";
import type { ProductColor, ProductSize } from "@/data/product-detail";
import { cartStore } from "@/lib/cart-store";
import type { CartProduct } from "@/lib/cart-store";
import { formatNumber, formatPrice } from "@/lib/format";
import { useCartStore } from "@/store/cart";

// mock cart api (replace with real endpoint later)
const mockUpdateCart = (variantKey: string, qty: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, 600));

type ProductPurchaseProps = {
  product: CartProduct;
  colors: ProductColor[];
  sizes: ProductSize[];
  maxQty: number;
};

export function ProductPurchase({
  product,
  colors,
  sizes,
  maxQty,
}: ProductPurchaseProps) {
  const router = useRouter();

  const { items, addItem, increaseQuantity, decreaseQuantity, removeItem } =
    useCartStore();

  const [colorId, setColorId] = useState<string>(
    colors.find((c) => c.inStock)?.id ?? "",
  );
  const [size, setSize] = useState<string>(
    sizes.find((s) => s.inStock)?.label ?? "",
  );
  const [pending, setPending] = useState<boolean>(false);

  // quantity in cart per variant (color + size), 0 = not in cart
  const variantKey = `${product.productId}-${colorId}-${size}`;
  const selectedColor = colors.find((c) => c.id === colorId);
  const qty =
    items.find((item) => item.variantId === variantKey)?.quantity ?? 0;
  const canBuy = Boolean(colorId && size);

  const HandleAddToCart = () => {
    if (!canBuy) return;

    const added = addItem(
      variantKey,
      1,
      maxQty,
      product.image,
      String(product.price),
    );

    if (added) {
      toast.success("به سبد خرید اضافه شد", {
        action: {
          label: "مشاهده سبد",
          onClick: () => router.push("/cart"),
        },
      });
    } else {
      toast.error("موجودی کافی نیست");
    }
  };

  const HandleIncreaseQuantity = () => {
    const increased = increaseQuantity(variantKey, maxQty);

    if (!increased) {
      toast.error("موجودی کافی نیست");
    }
  };

  const HandleDecreaseQuantity = () => {
    if (qty <= 0) return;

    decreaseQuantity(variantKey);

    if (qty === 1) {
      toast("از سبد خرید حذف شد");
    }
  };

  return (
    <div className="space-y-5">
      {/* color */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span id="color-label" className="text-label-lg text-text-primary">
            رنگ
          </span>
          {selectedColor ? (
            <span className="text-label-lg text-primary">
              {selectedColor.name}
            </span>
          ) : null}
        </div>

        <div
          role="radiogroup"
          aria-labelledby="color-label"
          className="flex flex-wrap gap-2"
        >
          {colors.map((color) => (
            <label key={color.id} className="cursor-pointer">
              <input
                type="radio"
                name="color"
                value={color.id}
                checked={colorId === color.id}
                onChange={() => setColorId(color.id)}
                disabled={!color.inStock}
                className="peer sr-only"
              />
              <span className="flex h-10 items-center gap-2 rounded-full border border-border-subtle px-3.5 text-body-md text-text-primary transition-colors duration-state-change peer-checked:border-primary peer-checked:bg-soft-tint peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary peer-disabled:cursor-not-allowed peer-disabled:opacity-50">
                <ColorDot swatch={color.swatch} />
                {color.name}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* size */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span id="size-label" className="text-label-lg text-text-primary">
            انتخاب سایز <span className="text-primary">{size}</span>
          </span>
          <Link
            href="/size-guide"
            className="inline-flex items-center gap-1 text-caption text-primary hover:text-primary-hover transition-colors duration-state-change"
          >
            <Ruler size={14} strokeWidth={1.75} aria-hidden="true" />
            راهنمای انتخاب سایز
          </Link>
        </div>

        <div
          role="radiogroup"
          aria-labelledby="size-label"
          className="flex flex-wrap gap-2"
        >
          {sizes.map((item) => (
            <label key={item.label} className="cursor-pointer">
              <input
                type="radio"
                name="size"
                value={item.label}
                checked={size === item.label}
                onChange={() => setSize(item.label)}
                disabled={!item.inStock}
                className="peer sr-only"
              />
              <span className="flex h-11 w-14 items-center justify-center rounded-md border border-border-subtle text-label-lg text-text-primary tabular-nums transition-colors duration-state-change peer-checked:border-primary peer-checked:bg-soft-tint peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary peer-disabled:cursor-not-allowed peer-disabled:text-text-muted peer-disabled:line-through">
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* actions: fixed bar on mobile, inline on desktop */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-border-subtle bg-surface-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(35,22,32,0.06)] lg:static lg:z-auto lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
        <div className="shrink-0 lg:hidden">
          <p className="text-caption text-text-muted">قیمت محصول</p>
          <p className="text-price text-text-primary tabular-nums">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="min-w-0 flex-1">
          {qty === 0 ? (
            <Button
              type="button"
              className="h-12"
              disabled={!canBuy || maxQty <= 0}
              onClick={HandleAddToCart}
            >
              <ShoppingCart size={18} />
              افزودن به سبد خرید
            </Button>
          ) : (
            <div className="flex h-12 items-center justify-between rounded-md border border-primary bg-surface-card">
              <button
                type="button"
                onClick={HandleIncreaseQuantity}
                disabled={qty >= maxQty}
                aria-label="افزودن یک عدد"
              >
                <Plus size={18} />
              </button>

              <div className="text-center leading-tight" aria-live="polite">
                <span className="block text-price text-text-primary tabular-nums">
                  {pending ? (
                    <Loader2
                      size={18}
                      className="mx-auto animate-spin text-primary"
                    />
                  ) : (
                    formatNumber(qty)
                  )}
                </span>
                <span className="block text-caption text-text-secondary">
                  در سبد خرید
                </span>
              </div>

              <button
                type="button"
                onClick={HandleDecreaseQuantity}
                aria-label={qty === 1 ? "حذف از سبد خرید" : "کم کردن یک عدد"}
              >
                {qty === 1 ? <Trash2 size={18} /> : <Minus size={18} />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
