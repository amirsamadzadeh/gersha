import type { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "ورود یا ثبت‌نام | گرشا",
};

export default function LoginRegisterPage() {
  return <LoginForm />;
}