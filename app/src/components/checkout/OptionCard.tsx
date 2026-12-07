import type { ReactNode } from "react";

type OptionCardProps = {
  name: string;
  value: string;
  checked: boolean;
  onChange: (value: string) => void;
  title: string;
  description?: string;
  trailing?: ReactNode;
  tone?: "default" | "snapppay";
};

export function OptionCard({
  name,
  value,
  checked,
  onChange,
  title,
  description,
  trailing,
  tone = "default",
}: OptionCardProps) {
  const snapp = tone === "snapppay";

  return (
    <label className="block cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        className={`flex items-center gap-3 rounded-lg border p-3.5 transition-colors duration-state-change peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary ${
          checked
            ? snapp
              ? "border-snapppay bg-snapppay-bg"
              : "border-primary bg-soft-tint"
            : "border-border-subtle bg-surface-card hover:border-primary"
        }`}
      >
        <span
          aria-hidden="true"
          className={`grid size-5 shrink-0 place-items-center rounded-full border bg-surface-card ${
            checked
              ? snapp
                ? "border-snapppay"
                : "border-primary"
              : "border-border-subtle"
          }`}
        >
          {checked ? (
            <span
              className={`size-2.5 rounded-full ${snapp ? "bg-snapppay" : "bg-primary"}`}
            />
          ) : null}
        </span>

        <span className="min-w-0 flex-1 space-y-0.5">
          <span
            className={`block text-label-lg ${snapp ? "text-on-snapppay-bg" : "text-text-primary"}`}
          >
            {title}
          </span>
          {description ? (
            <span
              className={`block text-caption tabular-nums ${snapp ? "text-on-snapppay-bg/80" : "text-text-secondary"}`}
            >
              {description}
            </span>
          ) : null}
        </span>

        {trailing}
      </span>
    </label>
  );
}