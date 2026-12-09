import {
  ClipboardList,
  LayoutDashboard,
  LifeBuoy,
  MessageSquare,
  Package,
  Settings,
  Tags,
  TicketPercent,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type AdminNavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
};

export const adminNav: AdminNavItem[] = [
  { title: "داشبورد مالی", href: "/control-panel", icon: LayoutDashboard },
  { title: "مدیریت محصول", href: "/control-panel/products", icon: Package },
  {
    title: "سفارش‌ها و پرینت",
    href: "/control-panel/orders",
    icon: ClipboardList,
  },
  {
    title: "دسته‌بندی و کاپ‌ها",
    href: "/control-panel/categories",
    icon: Tags,
  },
  {
    title: "کدهای تخفیف",
    href: "/control-panel/discounts",
    icon: TicketPercent,
  },
  {
    title: "نظرات مشتریان",
    href: "/control-panel/reviews",
    icon: MessageSquare,
  },
  {
    title: "تیکت‌های پشتیبانی",
    href: "/control-panel/tickets",
    icon: LifeBuoy,
  },
  {
    title: "تنظیمات کارگاه و ارسال",
    href: "/control-panel/settings",
    icon: Settings,
  },
];

// mock data, will come from the session later
export const adminProfile = {
  workshop: "کارگاه مرکزی گرشا",
  role: "مدیر تولید",
  name: "مریم افشار",
};
