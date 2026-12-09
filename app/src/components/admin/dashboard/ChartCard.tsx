import type { ReactNode } from "react";

type ChartCardProps = {
  title: string;
  legend?: ReactNode;
  className?: string;
  children: ReactNode;
};

export function ChartCard({
  title,
  legend,
  className = "",
  children,
}: ChartCardProps) {
  return (
    <section
      className={`space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5 ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-headline-sm text-text-primary">{title}</h2>
        {legend}
      </div>
      {children}
    </section>
  );
}

type LegendItem = { label: string; color: string; value?: string };

export function ChartLegend({
  items,
  stacked = false,
}: {
  items: LegendItem[];
  stacked?: boolean;
}) {
  return (
    <ul
      className={
        stacked ? "flex flex-col gap-2" : "flex flex-wrap items-center gap-4"
      }
    >
      {items.map((item) => (
        <li
          key={item.label}
          className="flex items-center gap-2 text-caption text-text-secondary"
        >
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: item.color }}
          />
          <span className={stacked ? "flex-1" : undefined}>{item.label}</span>
          {item.value ? (
            <span className="text-text-primary tabular-nums">{item.value}</span>
          ) : null}
        </li>
      ))}
    </ul>
  );
}