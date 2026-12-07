import type { ButtonHTMLAttributes } from "react";
import { Loader2 } from "lucide-react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
};

export function Button({
  loading = false,
  disabled,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={loading || disabled}
      className={`flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-60 cursor-pointer ${className}`}
      {...props}
    >
      {loading ? <Loader2 size={18} className="animate-spin" /> : null}
      {children}
    </button>
  );
}