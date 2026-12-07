import type { FormEvent } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type PhoneStepProps = {
  phone: string;
  error: string;
  loading: boolean;
  onPhoneChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
};

export function PhoneStep({
  phone,
  error,
  loading,
  onPhoneChange,
  onSubmit,
}: PhoneStepProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 text-center">
      <div className="space-y-1">
        <h1 className="text-headline-sm font-headline text-text-primary">
          ورود یا ثبت‌نام در گرشا
        </h1>
        <p className="text-body-md font-body text-text-secondary">
          شماره موبایل خود را وارد کنید
        </p>
      </div>

      <div className="space-y-2 text-right">
        <label
          htmlFor="phone"
          className="block text-label-lg font-label text-text-primary"
        >
          شماره موبایل
        </label>
        <Input
          id="phone"
          type="tel"
          inputMode="numeric"
          dir="ltr"
          autoFocus
          value={phone}
          onChange={(e) => onPhoneChange(e.target.value)}
          placeholder="0912 345 6789"
          className="text-center"
        />
        {error ? (
          <p className="text-caption font-caption text-danger">{error}</p>
        ) : null}
      </div>

      <Button type="submit" loading={loading}>
        دریافت کد تایید
      </Button>

      <p className="text-caption font-caption text-text-secondary">
        ورود شما به معنای پذیرش{" "}
        <Link href="/terms" className="text-primary hover:text-primary-hover">
          قوانین گرشا
        </Link>{" "}
        است.
      </p>
    </form>
  );
}