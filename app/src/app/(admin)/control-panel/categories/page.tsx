import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CategoriesManager } from "@/components/admin/categories/CategoriesManager";
import { getAdminCategories } from "@/data/admin-categories";

export const metadata: Metadata = {
  title: "دسته‌بندی و کاپ‌ها",
};

export default async function AdminCategoriesPage() {
  const data = await getAdminCategories();

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="دسته‌بندی و کاپ‌ها"
        description="مدیریت انواع محصول، سایز کاپ‌ها و پالت رنگی استاندارد کارگاه"
      />

      <CategoriesManager initialData={data} />
    </div>
  );
}
