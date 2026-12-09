import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type StatCardProps = {
  title: string;
  value: string;
  unit?: string;
  note?: ReactNode;
  icon: LucideIcon;
  badge?: string;
  tone?: "default" | "snapppay";
  action?: ReactNode;
  className?: string;
};

export function StatCard({
  title,
  value,
  unit,
  note,
  icon: Icon,
  badge,
  tone = "default",
  action,
  className = "",
}: StatCardProps) {
  const snapp = tone === "snapppay";

  return (
    <article
      className={`flex flex-col gap-3 rounded-lg border p-4 lg:p-5 ${
        snapp
          ? "border-snapppay/20 bg-snapppay-bg"
          : "border-border-subtle bg-surface-card"
      } ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h2
          className={`flex items-center gap-2 text-caption ${snapp ? "text-on-snapppay-bg" : "text-text-secondary"}`}
        >
          {title}
          {badge ? (
            <span className="rounded-full bg-snapppay px-2 py-0.5 text-on-snapppay tabular-nums">
              {badge}
            </span>
          ) : null}
        </h2>
        <Icon
          size={20}
          strokeWidth={1.75}
          aria-hidden="true"
          className={snapp ? "text-snapppay" : "text-primary"}
        />
      </div>

      
         <p
            className={`flex flex-wrap items-center  text-lg sm:text-headline-md lg:text-base lg:flex-nowrap leading-[1.35] font-bold tabular-nums ${
    snapp ? "text-on-snapppay-bg" : "text-text-primary"
  }`}
>
  {value}
  {unit ? (
    <span className="ms-1 text-xs sm:ms-1.5 sm:text-label-lg font-normal">
      {unit}
    </span>
  ) : null}
</p>


      {note ? (
        <p
          className={`text-caption ${snapp ? "text-on-snapppay-bg/80" : "text-text-secondary"}`}
        >
          {note}
        </p>
      ) : null}

      {action ? <div className="mt-auto pt-1">{action}</div> : null}
    </article>
  );
}