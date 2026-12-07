import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  variant?: "default" | "otp";
};

const variants = {
  default: "text-body-md font-body",
  otp: "text-headline-sm font-headline text-center tracking-[0.5em]",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ variant = "default", className = "", ...props }, ref) => (
    <input
      ref={ref}
      className={`w-full h-12 px-4 rounded-md border border-border-subtle bg-surface-canvas text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change ${variants[variant]} ${className}`}
      {...props}
    />
  ),
);

Input.displayName = "Input";