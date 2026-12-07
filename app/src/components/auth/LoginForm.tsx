"use client";

import Image from "next/image";
import Link from "next/link";
import { PhoneStep } from "./PhoneStep";
import { OtpStep } from "./OtpStep";
import { NameStep } from "./NameStep";
import { useAuthFlow } from "./useAuthFlow";
import type { Step } from "./useAuthFlow";

type StepPill = {
  key: Step;
  title: string;
};

export function LoginForm() {
  const auth = useAuthFlow();

  const steps: StepPill[] = [
    { key: "phone", title: "مرحله ۱: موبایل" },
    { key: "otp", title: "مرحله ۲: کد تایید" },
    ...(auth.isNewUser ? [{ key: "name" as Step, title: "مرحله ۳: نام" }] : []),
  ];

  return (
    <div className="min-h-dvh flex items-center justify-center bg-surface-canvas p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border-subtle bg-surface-card p-6 sm:p-8 space-y-6">
        {/* logo */}
        <Link href="/" className="flex justify-center">
          <Image
            src="/LogoDesktop.png"
            width={120}
            height={34}
            alt="لوگوی گرشا"
          />
        </Link>

        {/* step pills */}
        <div className="flex items-center justify-center gap-2">
          {steps.map((item) => (
            <span
              key={item.key}
              className={`text-caption font-caption px-3 py-1 rounded-full whitespace-nowrap ${
                item.key === auth.step
                  ? "bg-soft-tint text-on-soft-tint"
                  : "bg-surface-muted text-text-secondary"
              }`}
            >
              {item.title}
            </span>
          ))}
        </div>

        {auth.step === "phone" ? (
          <PhoneStep
            phone={auth.phone}
            error={auth.error}
            loading={auth.loading}
            onPhoneChange={auth.setPhone}
            onSubmit={auth.handleSendOtp}
          />
        ) : null}

        {auth.step === "otp" ? (
          <OtpStep
            phone={auth.phone}
            otp={auth.otp}
            error={auth.error}
            loading={auth.loading}
            resendTimer={auth.resendTimer}
            inputRef={auth.otpInputRef}
            onOtpChange={auth.setOtp}
            onSubmit={auth.handleVerifyOtp}
            onResend={auth.handleResend}
            onEditPhone={auth.handleEditPhone}
          />
        ) : null}

        {auth.step === "name" ? (
          <NameStep
            firstName={auth.firstName}
            lastName={auth.lastName}
            loading={auth.loading}
            onFirstNameChange={auth.setFirstName}
            onLastNameChange={auth.setLastName}
            onSubmit={auth.handleCompleteProfile}
            onSkip={auth.handleSkipName}
          />
        ) : null}
      </div>
    </div>
  );
}