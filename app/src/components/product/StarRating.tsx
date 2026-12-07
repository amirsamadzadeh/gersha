import { Star } from "lucide-react";

export function StarRating({
  rating,
  size = 16,
}: {
  rating: number;
  size?: number;
}) {
  return (
    <span
      role="img"
      aria-label={`امتیاز ${rating.toLocaleString("fa-IR")} از ۵`}
      className="inline-flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          strokeWidth={1.5}
          aria-hidden="true"
          className={i < rating ? "fill-primary text-primary" : "text-border-subtle"}
        />
      ))}
    </span>
  );
}