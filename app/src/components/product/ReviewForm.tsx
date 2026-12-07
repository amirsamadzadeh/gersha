"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

const MIN_LENGTH = 10;

// mock api (replace with real endpoint, check login on the server)
const mockSubmitReview = (rating: number, comment: string) =>
  new Promise<void>((resolve) => setTimeout(resolve, 700));

export function ReviewForm() {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (rating === 0) {
      setError("لطفا امتیاز خود را انتخاب کنید.");
      return;
    }
    if (comment.trim().length < MIN_LENGTH) {
      setError(
        `متن نظر باید حداقل ${MIN_LENGTH.toLocaleString("fa-IR")} حرف باشد.`,
      );
      return;
    }

    setLoading(true);
    try {
      await mockSubmitReview(rating, comment.trim());
      toast.success("نظر شما ثبت شد و پس از تایید نمایش داده می‌شود");
      setRating(0);
      setComment("");
    } catch {
      toast.error("ثبت نظر انجام نشد، دوباره تلاش کنید");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-5"
    >
      <h3 className="text-label-lg text-text-primary">
        تجربه‌ی خود را بنویسید
      </h3>

      <fieldset className="space-y-2">
        <legend className="text-body-md text-text-secondary">امتیاز شما</legend>
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={value}
                checked={rating === value}
                onChange={() => setRating(value)}
                className="peer sr-only"
              />
              <Star
                size={26}
                strokeWidth={1.5}
                aria-label={`${value.toLocaleString("fa-IR")} ستاره`}
                className={`rounded-sm transition-colors duration-state-change peer-focus-visible:outline-2 peer-focus-visible:outline-primary ${
                  value <= rating
                    ? "fill-primary text-primary"
                    : "text-border-subtle hover:text-primary"
                }`}
              />
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <label
          htmlFor="review-comment"
          className="block text-body-md text-text-secondary"
        >
          نظر شما
        </label>
        <textarea
          id="review-comment"
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="از کیفیت، سایز و راحتی محصول بگویید"
          className="min-h-28 w-full resize-y rounded-md border border-border-subtle bg-surface-canvas p-4 text-body-md text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change"
        />
        {error ? (
          <p role="alert" className="text-caption text-danger">
            {error}
          </p>
        ) : null}
      </div>

      <Button type="submit" loading={loading}>
        ثبت نظر
      </Button>
    </form>
  );
}