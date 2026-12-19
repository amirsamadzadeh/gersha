import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ProductForm } from "@/components/admin/products/ProductForm";

export const metadata: Metadata = {
  title: "افزودن محصول جدید",
};

export default function NewProductPage() {
  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="افزودن محصول جدید"
        description="اطلاعات محصول، قیمت و موجودی انبار را وارد کنید"
        action={
          <Link
            href="/control-panel/products"
            className="inline-flex items-center gap-2 rounded-md border border-border-subtle bg-surface-card px-4 py-2 text-label-lg text-text-primary transition-colors duration-state-change hover:border-primary hover:text-primary"
          >
            <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
            بازگشت به لیست
          </Link>
        }
      />

      <ProductForm mode="create" />
    </div>
  );
}
