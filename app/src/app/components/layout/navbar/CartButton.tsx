import { ShoppingCart } from "lucide-react";

export const CartButton = ({ count }: { count: number }) => (
  <button
    aria-label="سبد خرید"
    className="relative flex w-10 h-10 p-2.5 items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
  >
    <ShoppingCart strokeWidth={1.4} />
    <span className="absolute -top-0.5 -inset-e-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] leading-none text-white">
      {count.toLocaleString("fa-IR")}
    </span>
  </button>
);
