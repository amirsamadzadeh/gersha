export type DiscountType = "percent" | "fixed";

export interface DiscountCodeItem {
  id: string;
  code: string; // مثلاً YALDA20
  type: DiscountType;
  value: number; // 20 (درصد) یا 100000 (تومان)
  minOrderAmount: number;
  usedCount: number;
  maxUses?: number;
  expiresAt?: string; // مثلاً 1405/09/30
  active: boolean;
}

export interface AnnouncementBarConfig {
  enabled: boolean;
  text: string;
  linkLabel?: string;
  linkHref?: string;
  tone: "primary" | "snapppay" | "dark";
}

export interface AdminDiscountsData {
  announcement: AnnouncementBarConfig;
  discounts: DiscountCodeItem[];
}

// موقتاً ماک دیتا؛ بعداً از GET /api/discounts و GET /api/announcement خوانده می‌شود
export async function getAdminDiscounts(): Promise<AdminDiscountsData> {
  return {
    announcement: {
      enabled: true,
      text: "امروز ارسال تمام سفارش‌های بالای ۱ میلیون تومان کاملاً رایگان است!",
      linkLabel: "مشاهده محصولات",
      linkHref: "/products",
      tone: "primary",
    },
    discounts: [
      {
        id: "d-1",
        code: "YALDA20",
        type: "percent",
        value: 20,
        minOrderAmount: 800000,
        usedCount: 14,
        maxUses: 100,
        expiresAt: "۱۴۰۵/۰۹/۳۰",
        active: true,
      },
      {
        id: "d-2",
        code: "FIRST100",
        type: "fixed",
        value: 100000,
        minOrderAmount: 500000,
        usedCount: 38,
        expiresAt: "۱۴۰۵/۱۰/۱۵",
        active: true,
      },
      {
        id: "d-3",
        code: "SUMMER15",
        type: "percent",
        value: 15,
        minOrderAmount: 0,
        usedCount: 50,
        maxUses: 50,
        expiresAt: "۱۴۰۵/۰۶/۳۱",
        active: false,
      },
    ],
  };
}
