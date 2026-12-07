import type { ProductReview } from "@/data/product-detail";
import { formatDate, formatNumber } from "@/lib/format";
import { StarRating } from "./StarRating";
import { ReviewForm } from "./ReviewForm";

export function ProductReviews({ reviews }: { reviews: ProductReview[] }) {
  const average = reviews.length
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0;

  return (
    <section
      aria-labelledby="reviews-title"
      className="mt-10 grid gap-6 lg:mt-14 lg:grid-cols-12 lg:gap-10"
    >
      <div className="space-y-4 lg:col-span-7">
        <div className="flex items-end justify-between gap-3">
          <h2 id="reviews-title" className="text-headline-sm text-text-primary">
            نظرات کاربران
          </h2>
          {reviews.length ? (
            <div className="flex items-center gap-2 text-caption text-text-secondary">
              <StarRating rating={Math.round(average)} />
              <span className="tabular-nums">
                {formatNumber(Number(average.toFixed(1)))} از ۵ ·{" "}
                {formatNumber(reviews.length)} نظر
              </span>
            </div>
          ) : null}
        </div>

        {reviews.length ? (
          <ul className="space-y-4">
            {reviews.map((review) => (
              <li
                key={review.id}
                className="space-y-2 rounded-lg border border-border-subtle bg-surface-card p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-label-lg text-text-primary">
                      {review.author}
                    </span>
                    {review.verified ? (
                      <span className="text-caption text-sage">
                        خریدار این محصول
                      </span>
                    ) : null}
                  </div>
                  <time
                    dateTime={review.date}
                    className="text-caption text-text-muted"
                  >
                    {formatDate(review.date)}
                  </time>
                </div>
                <StarRating rating={review.rating} size={14} />
                <p className="text-body-md text-text-secondary">
                  {review.comment}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-1 rounded-lg border border-dashed border-border-subtle bg-surface-card p-8 text-center">
            <p className="text-label-lg text-text-primary">
              هنوز نظری ثبت نشده است
            </p>
            <p className="text-body-md text-text-secondary">
              اولین بازخورد را شما بدهید و تجربه‌ی خود را با دیگران به اشتراک
              بگذارید.
            </p>
          </div>
        )}
      </div>

      <div className="lg:col-span-5">
        <ReviewForm />
      </div>
    </section>
  );
}