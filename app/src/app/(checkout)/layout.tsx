import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";

export default function CheckoutLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="border-b border-border-subtle bg-surface-card">
        <div className="container-page flex h-14 items-center justify-between lg:h-20">
          {/* mobile */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/products"
              aria-label="بازگشت به فروشگاه"
              className="grid size-9 place-items-center rounded-md text-text-primary transition-colors duration-state-change hover:bg-surface-muted"
            >
              <ArrowRight strokeWidth={1.75} />
            </Link>
            <p className="text-label-lg text-text-primary">
              سبد خرید و تسویه‌حساب
            </p>
          </div>

          {/* desktop */}
          <Link href="/" className="hidden lg:block">
            <Image
              src="/LogoDesktop.png"
              width={105}
              height={30}
              alt="لوگوی گرشا"
            />
          </Link>
          <p className="hidden items-center gap-1.5 text-caption text-text-secondary lg:inline-flex">
            <Lock size={14} strokeWidth={1.75} aria-hidden="true" />
            تسویه‌حساب امن گرشا
          </p>
        </div>
      </header>

      <main>{children}</main>
    </>
  );
}