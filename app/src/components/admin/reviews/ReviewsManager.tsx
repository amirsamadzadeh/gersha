"use client";

import { useState } from "react";
import { Check, MessageSquareReply, Star, Trash2, X } from "lucide-react";
import {
  reviewStatusLabels,
  type AdminReviewItem,
  type ReviewStatus,
  type ReviewStatusFilter,
} from "@/data/admin-reviews";
import { formatNumber } from "@/lib/format";

interface Props {
  initialReviews: AdminReviewItem[];
}

const statusStyle: Record<ReviewStatus, string> = {
  pending: "bg-soft-tint text-on-soft-tint",
  approved: "bg-sage/10 text-sage",
  rejected: "bg-danger/10 text-danger",
};

const filters: { key: ReviewStatusFilter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "pending", label: "در انتظار تأیید" },
  { key: "approved", label: "تأیید شده" },
  { key: "rejected", label: "رد شده" },
];

export function ReviewsManager({ initialReviews }: Props) {
  const [reviews, setReviews] = useState<AdminReviewItem[]>(initialReviews);
  const [activeFilter, setActiveFilter] = useState<ReviewStatusFilter>("all");
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const counts: Record<ReviewStatusFilter, number> = {
    all: reviews.length,
    pending: reviews.filter((r) => r.status === "pending").length,
    approved: reviews.filter((r) => r.status === "approved").length,
    rejected: reviews.filter((r) => r.status === "rejected").length,
  };

  const filtered =
    activeFilter === "all"
      ? reviews
      : reviews.filter((r) => r.status === activeFilter);

  const handleStatusChange = (id: string, status: ReviewStatus) => {
    // TODO(backend): PATCH /api/reviews/:id { status }
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  };

  const handleDelete = (id: string) => {
    // TODO(backend): DELETE /api/reviews/:id
    setReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const openReply = (review: AdminReviewItem) => {
    setReplyingId(review.id);
    setReplyText(review.adminReply ?? "");
  };

  const handleSaveReply = (id: string) => {
    const trimmed = replyText.trim();
    // TODO(backend): PATCH /api/reviews/:id/reply { adminReply: trimmed }
    setReviews((prev) =>
      prev.map((r) =>
        r.id === id ? { ...r, adminReply: trimmed || undefined } : r,
      ),
    );
    setReplyingId(null);
    setReplyText("");
  };

  return (
    <div className="space-y-4">
      {/* تب‌های فیلتر */}
      <nav
        aria-label="فیلتر وضعیت نظرات"
        className="flex flex-wrap gap-2 rounded-lg border border-border-subtle bg-surface-card p-3"
      >
        {filters.map((filter) => {
          const active = activeFilter === filter.key;
          return (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-caption transition-colors duration-state-change ${
                active
                  ? "border-primary bg-soft-tint text-on-soft-tint"
                  : "border-border-subtle text-text-primary hover:border-primary"
              }`}
            >
              {filter.label}
              <span className="tabular-nums text-text-secondary">
                {formatNumber(counts[filter.key])}
              </span>
            </button>
          );
        })}
      </nav>

      {/* لیست نظرات */}
      {filtered.length > 0 ? (
        <ul className="space-y-3">
          {filtered.map((review) => (
            <li
              key={review.id}
              className="space-y-3 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5"
            >
              {/* هدر کارت نظر */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-label-lg text-text-primary">
                      {review.customerName}
                    </span>
                    <span className="text-caption text-text-secondary">
                      • کد {review.productCode} ({review.productName})
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className="flex items-center gap-0.5 text-amber-500"
                      aria-label={`امتیاز ${review.rating} از ۵`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <Star
                          key={idx}
                          size={14}
                          className={
                            idx < review.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-border-subtle"
                          }
                        />
                      ))}
                    </div>
                    <span className="text-caption text-text-muted tabular-nums">
                      {review.createdAt}
                    </span>
                  </div>
                </div>

                <span
                  className={`inline-flex rounded-full px-2.5 py-0.5 text-caption ${statusStyle[review.status]}`}
                >
                  {reviewStatusLabels[review.status]}
                </span>
              </div>

              {/* متن نظر */}
              <p className="text-body-md text-text-primary leading-relaxed">
                {review.comment}
              </p>

              {/* پاسخ ثبت‌شده ادمین */}
              {review.adminReply && replyingId !== review.id && (
                <div className="rounded-md border-s-2 border-primary bg-surface-canvas px-3.5 py-2.5 text-caption text-text-secondary">
                  <span className="font-semibold text-text-primary">
                    پاسخ کارگاه:{" "}
                  </span>
                  {review.adminReply}
                </div>
              )}

              {/* فرم ثبت/ویرایش پاسخ */}
              {replyingId === review.id && (
                <div className="space-y-2 rounded-md border border-border-subtle bg-surface-canvas p-3">
                  <textarea
                    rows={2}
                    placeholder="پاسخ کارگاه را بنویسید..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="w-full rounded-md border border-border-subtle bg-surface-card p-2.5 text-body-md text-text-primary outline-none focus:border-primary"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReplyingId(null)}
                      className="h-8 cursor-pointer rounded-md border border-border-subtle px-3 text-caption text-text-secondary hover:border-primary"
                    >
                      انصراف
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveReply(review.id)}
                      className="h-8 cursor-pointer rounded-md bg-primary px-3.5 text-caption text-on-primary hover:bg-primary-hover"
                    >
                      ثبت پاسخ
                    </button>
                  </div>
                </div>
              )}

              {/* دکمه‌های عملیات */}
              <div className="flex flex-wrap items-center gap-2 border-t border-border-subtle pt-3">
                {review.status !== "approved" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(review.id, "approved")}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-sage/10 px-3 text-caption text-sage transition-colors hover:bg-sage/20"
                  >
                    <Check size={14} strokeWidth={2} />
                    تأیید و انتشار
                  </button>
                )}

                {review.status !== "rejected" && (
                  <button
                    type="button"
                    onClick={() => handleStatusChange(review.id, "rejected")}
                    className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md bg-danger/10 px-3 text-caption text-danger transition-colors hover:bg-danger/20"
                  >
                    <X size={14} strokeWidth={2} />
                    رد کردن
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => openReply(review)}
                  className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle px-3 text-caption text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  <MessageSquareReply size={14} strokeWidth={1.75} />
                  {review.adminReply ? "ویرایش پاسخ" : "پاسخ"}
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(review.id)}
                  aria-label="حذف نظر"
                  className="ms-auto inline-flex h-8 cursor-pointer items-center gap-1 rounded-md px-2.5 text-caption text-text-muted transition-colors hover:text-danger"
                >
                  <Trash2 size={14} strokeWidth={1.75} />
                  حذف
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-lg border border-border-subtle bg-surface-card px-6 py-12 text-center text-body-md text-text-secondary">
          نظری در این بخش وجود ندارد.
        </div>
      )}
    </div>
  );
}
