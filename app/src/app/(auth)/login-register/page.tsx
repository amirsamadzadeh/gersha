"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Loader2 } from "lucide-react";
import { toast } from "sonner";

type Step = "phone" | "otp" | "name";

const OTP_LENGTH = 4;
const RESEND_SECONDS = 60;

// convert persian/arabic digits to english (users often type with mobile keyboard)
const toEnglishDigits = (value: string) =>
  value.replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776)).replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

const isValidPhone = (phone: string) => /^09\d{9}$/.test(phone);

// mock api calls (replace with real endpoints later)
const mockSendOtp = (phone: string) =>
  new Promise<void>((resolve) => setTimeout(resolve, 800));

const mockVerifyOtp = (phone: string, code: string) =>
  new Promise<{ isNewUser: boolean }>((resolve, reject) =>
    setTimeout(() => {
      if (code === "1234") resolve({ isNewUser: true });
      else reject(new Error("کد وارد شده صحیح نیست"));
    }, 800),
  );

const mockCompleteProfile = (firstName: string, lastName: string) =>
  new Promise<void>((resolve) => setTimeout(resolve, 600));

type StepPill = {
  key: Step;
  title: string;
};

export default function LoginRegisterPage() {
  const router = useRouter();

  const [step, setStep] = useState<Step>("phone");
  const [isNewUser, setIsNewUser] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const [phone, setPhone] = useState<string>("");
  const [otp, setOtp] = useState<string>("");
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");

  const [resendTimer, setResendTimer] = useState<number>(0);
  const otpInputRef = useRef<HTMLInputElement>(null);

  // countdown for resend otp
  useEffect(() => {
    if (resendTimer <= 0) return;
    const timer = setInterval(() => setResendTimer((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [resendTimer]);

  useEffect(() => {
    if (step === "otp") otpInputRef.current?.focus();
  }, [step]);

  const steps: StepPill[] = [
    { key: "phone", title: "مرحله ۱: موبایل" },
    { key: "otp", title: "مرحله ۲: کد تایید" },
    ...(isNewUser ? [{ key: "name" as Step, title: "مرحله ۳: نام" }] : []),
  ];

  const handleSendOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const value = toEnglishDigits(phone.trim());
    if (!isValidPhone(value)) {
      setError("شماره موبایل را درست وارد کنید.");
      return;
    }

    setLoading(true);
    await mockSendOtp(value);
    setLoading(false);

    setPhone(value);
    setOtp("");
    setResendTimer(RESEND_SECONDS);
    setStep("otp");
    toast.success("کد تایید ارسال شد");
  };

  const handleResend = async () => {
    if (resendTimer > 0) return;
    setLoading(true);
    await mockSendOtp(phone);
    setLoading(false);
    setResendTimer(RESEND_SECONDS);
    toast.success("کد تایید دوباره ارسال شد");
  };

  const handleVerifyOtp = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const value = toEnglishDigits(otp.trim());
    if (value.length !== OTP_LENGTH) {
      setError("کد تایید باید ۴ رقم باشد.");
      return;
    }

    setLoading(true);
    try {
      const result = await mockVerifyOtp(phone, value);
      setIsNewUser(result.isNewUser);

      if (result.isNewUser) {
        setStep("name");
      } else {
        toast.success("با موفقیت وارد شدید");
        router.push("/");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "خطایی پیش آمد.");
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async (e: FormEvent) => {
    e.preventDefault();

    setLoading(true);
    await mockCompleteProfile(firstName.trim(), lastName.trim());
    setLoading(false);
    toast.success("ثبت‌نام شما تکمیل شد");
    router.push("/");
  };

  const handleSkipName = () => {
    router.push("/");
  };

  const handleEditPhone = () => {
    setOtp("");
    setError("");
    setResendTimer(0);
    setStep("phone");
  };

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
        <div dir="rtl" className="flex items-center justify-center gap-2">
          {steps.map((item) => (
            <span
              key={item.key}
              className={`text-caption font-caption px-3 py-1 rounded-full whitespace-nowrap ${
                item.key === step
                  ? "bg-soft-tint text-on-soft-tint"
                  : "bg-surface-muted text-text-secondary"
              }`}
            >
              {item.title}
            </span>
          ))}
        </div>

        {/* phone step */}
        {step === "phone" ? (
          <form dir="rtl" onSubmit={handleSendOtp} className="space-y-5 text-center">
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
              <input
                id="phone"
                type="tel"
                inputMode="numeric"
                dir="ltr"
                autoFocus
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0912 345 6789"
                className="w-full h-12 px-4 text-center rounded-md border border-border-subtle bg-surface-canvas text-body-md font-body text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change"
              />
              {error ? (
                <p className="text-caption font-caption text-danger">{error}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              دریافت کد تایید
            </button>

            <p className="text-caption font-caption text-text-secondary">
              ورود شما به معنای پذیرش{" "}
              <Link href="/terms" className="text-primary hover:text-primary-hover">
                قوانین گرشا
              </Link>{" "}
              است.
            </p>
          </form>
        ) : null}

        {/* otp step */}
        {step === "otp" ? (
          <form dir="rtl" onSubmit={handleVerifyOtp} className="space-y-5 text-center">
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
                  onClick={handleEditPhone}
                  className="text-primary hover:text-primary-hover cursor-pointer"
                >
                  ویرایش شماره
                </button>
              </p>
            </div>

            <div className="space-y-2">
              <input
                ref={otpInputRef}
                type="tel"
                inputMode="numeric"
                dir="ltr"
                maxLength={OTP_LENGTH}
                autoComplete="one-time-code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="----"
                className="w-full h-12 px-4 text-center tracking-[0.5em] rounded-md border border-border-subtle bg-surface-canvas text-headline-sm font-headline text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change"
              />
              {error ? (
                <p className="text-caption font-caption text-danger">{error}</p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              تایید و ورود
            </button>

            <button
              type="button"
              onClick={handleResend}
              disabled={resendTimer > 0}
              className="text-caption font-caption text-primary hover:text-primary-hover disabled:text-text-secondary disabled:cursor-not-allowed cursor-pointer"
            >
              {resendTimer > 0
                ? `ارسال مجدد کد (${resendTimer.toLocaleString("fa-IR")} ثانیه)`
                : "ارسال مجدد کد"}
            </button>
          </form>
        ) : null}

        {/* name step (new users only) */}
        {step === "name" ? (
          <form dir="rtl" onSubmit={handleCompleteProfile} className="space-y-5 text-center">
            <div className="space-y-1">
              <h1 className="text-headline-sm font-headline text-text-primary">
                چند لحظه دیگر تا ورود
              </h1>
              <p className="text-body-md font-body text-text-secondary">
                اسمت رو بهمون بگو تا تجربه بهتری برات بسازیم
              </p>
            </div>

            <div className="space-y-3 text-right">
              <div className="space-y-2">
                <label
                  htmlFor="firstName"
                  className="block text-label-lg font-label text-text-primary"
                >
                  نام
                </label>
                <input
                  id="firstName"
                  type="text"
                  autoFocus
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="مثلا نگار"
                  className="w-full h-12 px-4 rounded-md border border-border-subtle bg-surface-canvas text-body-md font-body text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="lastName"
                  className="block text-label-lg font-label text-text-primary"
                >
                  نام خانوادگی
                </label>
                <input
                  id="lastName"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="مثلا احمدی"
                  className="w-full h-12 px-4 rounded-md border border-border-subtle bg-surface-canvas text-body-md font-body text-text-primary placeholder:text-text-muted focus:border-primary outline-none transition-colors duration-state-change"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change disabled:opacity-60 cursor-pointer"
            >
              {loading ? <Loader2 size={18} className="animate-spin" /> : null}
              تکمیل ثبت‌نام
            </button>

            <button
              type="button"
              onClick={handleSkipName}
              className="flex w-full items-center justify-center gap-1 text-label-lg font-label text-text-secondary hover:text-text-primary transition-colors duration-state-change cursor-pointer"
            >
              فعلا رد کن
              <ChevronRight size={16} />
            </button>
          </form>
        ) : null}
      </div>
    </div>
  );
}
