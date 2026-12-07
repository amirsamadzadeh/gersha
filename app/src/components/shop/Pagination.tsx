import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { formatNumber } from "@/lib/format";

type PaginationProps = {
  page: number;
  totalPages: number;
  hrefForPage: (page: number) => string;
};

// e.g. 1 … 4 5 6 … 10
function getPages(page: number, total: number): (number | "gap")[] {
  const numbers = [...new Set([1, page - 1, page, page + 1, total])]
    .filter((n) => n >= 1 && n <= total)
    .sort((a, b) => a - b);

  const result: (number | "gap")[] = [];
  numbers.forEach((n, i) => {
    if (i > 0 && n - numbers[i - 1] > 1) result.push("gap");
    result.push(n);
  });

  return result;
}

const base =
  "grid size-10 place-items-center rounded-md border text-label-lg tabular-nums transition-colors duration-state-change";

export function Pagination({ page, totalPages, hrefForPage }: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="صفحه‌بندی" className="mt-8 flex justify-center">
      <ul className="flex items-center gap-1.5">
        {/* previous */}
        <li>
          {page > 1 ? (
            <Link
              href={hrefForPage(page - 1)}
              rel="prev"
              aria-label="صفحه قبل"
              className={`${base} border-border-subtle bg-surface-card text-text-primary hover:border-primary`}
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${base} border-border-subtle text-text-muted opacity-50`}
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </span>
          )}
        </li>

        {getPages(page, totalPages).map((item, index) =>
          item === "gap" ? (
            <li key={`gap-${index}`} aria-hidden="true" className="px-1 text-text-muted">
              …
            </li>
          ) : (
            <li key={item}>
              <Link
                href={hrefForPage(item)}
                aria-label={`صفحه ${formatNumber(item)}`}
                aria-current={item === page ? "page" : undefined}
                className={`${base} ${
                  item === page
                    ? "border-primary bg-primary text-on-primary"
                    : "border-border-subtle bg-surface-card text-text-primary hover:border-primary"
                }`}
              >
                {formatNumber(item)}
              </Link>
            </li>
          ),
        )}

        {/* next */}
        <li>
          {page < totalPages ? (
            <Link
              href={hrefForPage(page + 1)}
              rel="next"
              aria-label="صفحه بعد"
              className={`${base} border-border-subtle bg-surface-card text-text-primary hover:border-primary`}
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </Link>
          ) : (
            <span
              aria-disabled="true"
              className={`${base} border-border-subtle text-text-muted opacity-50`}
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </span>
          )}
        </li>
      </ul>
    </nav>
  );
}