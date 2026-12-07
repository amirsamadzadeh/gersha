import type { FormEvent, RefObject } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export const OTP_LENGTH = 4;

type OtpStepProps = {
  phone: string;
  otp: string;
  error: string;
  loading: boolean;
  resendTimer: number;
  inputRef: RefObject<HTMLInputElement | null>;
  onOtpChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onResend: () => void;
  onEditPhone: () => void;
};

export function OtpStep({
  phone,
  otp,
  error,
  loading,
  resendTimer,
  inputRef,
  onOtpChange,
  onSubmit,
  onResend,
  onEditPhone,
}: OtpStepProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 text-center">
      <div className="space-y-1">
        <h1 className="text-headline-sm font-headline text-text-primary">
          کد تایید را وارد کنید
        </h1>
        <p className="text-body-md font-body text-text-secondary">
          کد ۴ رقمی به شماره{" "}
          <span dir="ltr" className="inline-block">
            {phone}
          </span>{" "}
          پیامک شد.{" "}
          <button
            type="button"
            onClick={onEditPhone}
            className="text-primary hover:text-primary-hover cursor-pointer"
          >
            ویرایش شماره
          </button>
        </p>
      </div>

      <div className="space-y-2">
        <Input
          ref={inputRef}
          variant="otp"
          type="tel"
          inputMode="numeric"
          autoComplete="one-time-code"
          dir="ltr"
          maxLength={OTP_LENGTH}
          value={otp}
          onChange={(e) => onOtpChange(e.target.value)}
          placeholder="----"
        />
        {error ? (
          <p className="text-caption font-caption text-danger">{error}</p>
        ) : null}
      </div>

      <Button type="submit" loading={loading}>
        تایید و ورود
      </Button>

      <button
        type="button"
        onClick={onResend}
        disabled={resendTimer > 0}
        className="text-caption font-caption text-primary hover:text-primary-hover disabled:text-text-secondary disabled:cursor-not-allowed cursor-pointer"
      >
        {resendTimer > 0
          ? `ارسال مجدد کد (${resendTimer.toLocaleString("fa-IR")} ثانیه)`
          : "ارسال مجدد کد"}
      </button>
    </form>
  );
}