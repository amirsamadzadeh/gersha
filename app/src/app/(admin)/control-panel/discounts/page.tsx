import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DiscountsManager } from "@/components/admin/discounts/DiscountsManager";
import { getAdminDiscounts } from "@/data/admin-discounts";

export const metadata: Metadata = {
  title: "کدهای تخفیف و اطلاع‌رسانی",
};

export default async function AdminDiscountsPage() {
  const data = await getAdminDiscounts();

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="کدهای تخفیف و نوار اطلاع‌رسانی"
        description="مدیریت کدهای تخفیف فروشگاه و نوار بالای نوبار سایت"
      />

      <DiscountsManager initialData={data} />
    </div>
  );
}
