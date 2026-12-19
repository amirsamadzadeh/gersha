import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { TicketsManager } from "@/components/admin/tickets/TicketsManager";
import { getAdminTickets } from "@/data/admin-tickets";

export const metadata: Metadata = {
  title: "تیکت‌های پشتیبانی",
};

export default async function AdminTicketsPage() {
  const tickets = await getAdminTickets();

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="تیکت‌های پشتیبانی"
        description="پاسخ‌گویی به سوالات مشتریان و پیگیری درخواست‌های پشتیبانی"
      />

      <TicketsManager initialTickets={tickets} />
    </div>
  );
}
