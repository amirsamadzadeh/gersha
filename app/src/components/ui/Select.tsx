import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

export function Select({
  className = "",
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select
        className={`h-10 w-full appearance-none rounded-md border border-border-subtle bg-surface-canvas ps-3 pe-9 text-label-lg text-text-primary outline-none transition-colors duration-state-change hover:border-primary focus:border-primary cursor-pointer ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        size={16}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute inset-e-3 top-1/2 -translate-y-1/2 text-text-secondary"
      />
    </div>
  );
}