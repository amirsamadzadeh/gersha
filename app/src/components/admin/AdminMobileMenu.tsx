"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Store, X } from "lucide-react";
import { AdminNavLinks } from "./AdminNavLinks";
import { AdminProfile } from "./AdminProfile";

export function AdminMobileMenu() {
  const [open, setOpen] = useState<boolean>(false);

  const close = () => setOpen(false);

  // lock page scroll and close with escape
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* top bar (mobile and tablet) */}
      <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-border-subtle bg-surface-card px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="منو"
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-md text-text-primary transition-colors duration-state-change hover:bg-surface-muted cursor-pointer"
        >
          <Menu strokeWidth={1.75} />
        </button>

        <Link href="/control-panel" className="flex items-center gap-2">
          <Image
            src="/LogoMobile.png"
            width={102}
            height={32}
            alt="لوگوی گرشا"
          />
          <span className="rounded-full bg-soft-tint px-2.5 py-0.5 text-caption text-primary">
            کارگاه
          </span>
        </Link>

        <Link
          href="/"
          aria-label="مشاهده سایت"
          className="ms-auto flex size-10 items-center justify-center rounded-md text-text-secondary transition-colors duration-state-change hover:bg-surface-muted hover:text-primary"
        >
          <Store size={20} strokeWidth={1.75} />
        </Link>
      </header>

      {/* drawer */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 lg:hidden ${open ? "visible" : "invisible"}`}
      >
        {/* overlay */}
        <div
          onClick={close}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />

        {/* panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="منوی پنل مدیریت"
          className={`absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-surface-card shadow-xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex items-center justify-between border-b border-border-subtle p-4">
            <div className="flex items-center gap-2">
              <Image
                src="/LogoMobile.png"
                width={102}
                height={32}
                alt="لوگوی گرشا"
              />
              <span className="rounded-full bg-soft-tint px-2.5 py-0.5 text-caption text-primary">
                کارگاه
              </span>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="بستن"
              className="flex size-9 items-center justify-center rounded-md text-text-primary transition-colors duration-state-change hover:bg-surface-muted cursor-pointer"
            >
              <X strokeWidth={1.75} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-3 scrollbar-none [&::-webkit-scrollbar]:hidden">
            <AdminNavLinks onNavigate={close} />
          </div>

          <div className="border-t border-border-subtle p-4">
            <AdminProfile />
          </div>
        </aside>
      </div>
    </>
  );
}