"use client";

import { useState } from "react";
import { Loader2, X } from "lucide-react";
import { Input } from "@/components/ui/Input";

type DiscountCodeProps = {
  applied: string | null;
  onApply: (code: string) => Promise<void>; // throws Error(message) when invalid
  onRemove: () => void;
};

export function DiscountCode({ applied, onApply, onRemove }: DiscountCodeProps) {
  const [code, setCode] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const submit = async () => {
    const value = code.trim();
    if (!value) {
      setError("کد تخفیف را وارد کنید.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      await onApply(value);
      setCode("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطایی پیش آمد.");
    } finally {
      setLoading(false);
    }
  };

  if (applied) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-md bg-soft-tint px-3.5 py-3">
        <p className="text-body-md text-on-soft-tint">
          کد <span dir="ltr">{applied}</span> اعمال شد
        </p>
        <button
          type="button"
          onClick={onRemove}
          aria-label="حذف کد تخفیف"
          className="grid size-7 place-items-center rounded-full text-on-soft-tint transition-colors duration-state-change hover:bg-border-subtle cursor-pointer"
        >
          <X size={16} strokeWidth={2} />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex gap-2">
        <Input
          id="discount"
          dir="ltr"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          onKeyDown={(e) => {
            // this input lives inside the checkout form, enter must not submit the order
            if (e.key === "Enter") {
              e.preventDefault();
              submit();
            }
          }}
          aria-label="کد تخفیف"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "discount-error" : undefined}
          placeholder="کد تخفیف را وارد کنید"
          className="aria-invalid:border-danger"
        />
        <button
          type="button"
          onClick={submit}
          disabled={loading}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-md border border-primary px-5 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint disabled:opacity-60 cursor-pointer"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          اعمال کد
        </button>
      </div>
      {error ? (
        <p id="discount-error" role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}