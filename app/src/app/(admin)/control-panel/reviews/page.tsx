import type { Metadata } from "next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ReviewsManager } from "@/components/admin/reviews/ReviewsManager";
import { getAdminReviews } from "@/data/admin-reviews";

export const metadata: Metadata = {
  title: "نظرات مشتریان",
};

export default async function AdminReviewsPage() {
  const reviews = await getAdminReviews();

  return (
    <div className="space-y-4 lg:space-y-6">
      <AdminPageHeader
        title="نظرات مشتریان"
        description="بررسی، تأیید یا پاسخ به دیدگاه‌های ثبت‌شده برای محصولات"
      />

      <ReviewsManager initialReviews={reviews} />
    </div>
  );
}
