export type ReviewStatus = "pending" | "approved" | "rejected";
export type ReviewStatusFilter = "all" | ReviewStatus;

export interface AdminReviewItem {
  id: string;
  customerName: string;
  productCode: string;
  productName: string;
  rating: number; // 1 تا 5
  comment: string;
  createdAt: string;
  status: ReviewStatus;
  adminReply?: string;
}

export const reviewStatusLabels: Record<ReviewStatus, string> = {
  pending: "در انتظار تأیید",
  approved: "تأیید شده",
  rejected: "رد شده",
};

// موقتاً ماک دیتا؛ بعداً از GET /api/reviews در بک‌اند Express خوانده می‌شود
export async function getAdminReviews(): Promise<AdminReviewItem[]> {
  return [
    {
      id: "r-1",
      customerName: "سارا احمدی",
      productCode: "2022",
      productName: "سوتین اسفنجی نخی کلاسیک",
      rating: 5,
      comment:
        "کیفیت دوخت و پارچه عالی بود، دقیقاً مطابق جدول سایزبندی و بسته‌بندی کاملاً محرمانه به دستم رسید.",
      createdAt: "۱۴۰۵/۰۶/۱۸",
      status: "pending",
    },
    {
      id: "r-2",
      customerName: "نیلوفر کریمی",
      productCode: "2018",
      productName: "ست گیپور زرشکی",
      rating: 4,
      comment:
        "رنگش خیلی شیکه، فقط ارسال به اصفهان یک روز بیشتر از انتظار طول کشید.",
      createdAt: "۱۴۰۵/۰۶/۱۶",
      status: "approved",
      adminReply: "ممنون از نظر شما نیلوفر جان، بابت تأخیر پست پوزش می‌خواهیم.",
    },
    {
      id: "r-3",
      customerName: "کاربر مهمان",
      productCode: "2045",
      productName: "سوتین نخی روزمره",
      rating: 2,
      comment: "تست تبلیغاتی نامرتبط...",
      createdAt: "۱۴۰۵/۰۶/۱۴",
      status: "rejected",
    },
  ];
}
