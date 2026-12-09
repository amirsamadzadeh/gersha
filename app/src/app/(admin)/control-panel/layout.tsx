import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminMobileMenu } from "@/components/admin/AdminMobileMenu";
import { AdminSidebar } from "@/components/admin/AdminSidebar";

// the admin area must never appear in google
export const metadata: Metadata = {
  title: { default: "پنل مدیریت", template: "%s | پنل مدیریت" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  // TODO(auth): check the session on the server, only ADMIN can see this layout
  return (
    <div className="min-h-dvh bg-surface-canvas lg:flex">
      <AdminSidebar />

      <div className="min-w-0 flex-1">
        <AdminMobileMenu />
        <main className="mx-auto w-full max-w-6xl p-4 lg:p-8">{children}</main>
      </div>
    </div>
  );
}