import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export type Crumb = {
  title: string;
  href?: string;
};

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="مسیر صفحه" className="overflow-x-auto">
      <ol className="flex items-center gap-1.5 whitespace-nowrap text-caption text-text-secondary">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.title} className="flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link
                  href={item.href}
                  className="hover:text-primary transition-colors duration-state-change"
                >
                  {item.title}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  className={isLast ? "text-text-primary" : undefined}
                >
                  {item.title}
                </span>
              )}
              {!isLast ? (
                <ChevronLeft size={14} strokeWidth={1.75} aria-hidden="true" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}