"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { OTP_LENGTH } from "./OtpStep";

export type Step = "phone" | "otp" | "name";

const RESEND_SECONDS = 60;

// convert persian/arabic digits to english (users often type with mobile keyboard)
const toEnglishDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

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

export function useAuthFlow() {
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

  return {
    step,
    isNewUser,
    loading,
    error,
    phone,
    otp,
    firstName,
    lastName,
    resendTimer,
    otpInputRef,
    setPhone,
    setOtp,
    setFirstName,
    setLastName,
    handleSendOtp,
    handleResend,
    handleVerifyOtp,
    handleCompleteProfile,
    handleSkipName,
    handleEditPhone,
  };
}
