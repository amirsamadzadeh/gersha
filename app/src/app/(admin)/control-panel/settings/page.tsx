import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { SettingsTabs } from "@/components/admin/settings/SettingsTabs";
import { getAdminSettings } from "@/data/admin-settings";

export const metadata: Metadata = {
  title: "تنظیمات کارگاه و ارسال",
};

export default async function AdminSettingsPage() {
  const settings = await getAdminSettings();

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="تنظیمات کارگاه و ارسال"
        description="مدیریت مشخصات فرستنده، درگاه‌های پرداخت و سرویس پیامک"
      />

      <SettingsTabs initialData={settings} />
    </div>
  );
}
