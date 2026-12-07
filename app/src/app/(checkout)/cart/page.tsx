import type { Metadata } from "next";
import { CheckoutView } from "@/components/checkout/CheckoutView";

// cart pages must stay out of google
export const metadata: Metadata = {
  title: "سبد خرید و تسویه‌حساب",
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return <CheckoutView />;
}