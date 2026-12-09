import { formatPrice } from "@/lib/format";

type TooltipItem = {
  name?: string;
  value?: number;
  color?: string;
  payload?: { fill?: string };
};

type ChartTooltipProps = {
  active?: boolean;
  payload?: TooltipItem[];
  label?: string;
};

// recharts passes these props into the element automatically
export function ChartTooltip({ active, payload, label }: ChartTooltipProps) {
  if (!active || !payload?.length) return null;

  return (
    <div
      dir="rtl"
      className="rounded-md border border-border-subtle bg-surface-card px-3 py-2 shadow-md"
    >
      {label ? (
        <p className="mb-1 text-caption text-text-secondary">{label}</p>
      ) : null}
      <ul className="space-y-1">
        {payload.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-2 text-caption text-text-primary"
          >
            <span
              aria-hidden="true"
              className="size-2.5 rounded-full"
              style={{ backgroundColor: item.color ?? item.payload?.fill }}
            />
            <span>{item.name}:</span>
            <span className="tabular-nums">{formatPrice(item.value ?? 0)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}