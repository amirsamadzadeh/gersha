"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Menu, User, X } from "lucide-react";
import { FaPhone } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { RiTelegram2Fill, RiTwitterXLine } from "react-icons/ri";
// import { logoutAction } from "@/app/actions/auth";

type UserType = {
  name?: string | null;
  role: "ADMIN" | "USER";
};

type Props = {
  user: UserType | null;
};

type MenuLink = {
  title: string;
  href: string;
};

type MenuGroup = {
  title: string;
  links: MenuLink[];
};

const topLinks: MenuLink[] = [{ title: "همه محصولات", href: "/products" }];

const groups: MenuGroup[] = [
  {
    title: "دسته‌بندی محصولات",
    links: [
      { title: "فنردار", href: "/products?category=underwire" },
      { title: "بدون فنر", href: "/products?category=wireless" },
      { title: "پرسی (بدون درز)", href: "/products?category=seamless" },
      { title: "اسفنجی", href: "/products?category=padded" },
      { title: "توری و دانتل", href: "/products?category=lace" },
      { title: "سوتین ست", href: "/products?category=sets" },
    ],
  },
  {
    title: "خرید بر اساس کاپ",
    links: [
      { title: "کاپ B", href: "/products?cup=B" },
      { title: "کاپ C", href: "/products?cup=C" },
      { title: "کاپ D", href: "/products?cup=D" },
    ],
  },
];

const pageLinks: MenuLink[] = [
  { title: "راهنمای سایز", href: "/size-guide" },
  { title: "سوالات متداول", href: "/faq" },
  { title: "درباره ما", href: "/about-us" },
  { title: "تماس با ما", href: "/contact-us" },
];

export function MobileMenu({ user }: Props) {
  const [open, setOpen] = useState<boolean>(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  const isAdmin = user?.role === "ADMIN";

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
      {/* menu icon */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="منو"
        className="flex w-10 h-10 items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
      >
        <Menu strokeWidth={1.75} />
      </button>

      {/* slider */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}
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
          aria-label="منو"
          dir="rtl"
          className={`absolute inset-y-0 right-0 flex w-[85%] max-w-sm flex-col bg-surface-card shadow-xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* header */}
          <div className="flex items-center justify-between border-b border-border-subtle p-4">
            <Link href="/" onClick={close}>
              <Image
                src="/LogoMobile.png"
                width={102}
                height={32}
                alt="لوگوی گرشا"
              />
            </Link>

            <button
              type="button"
              onClick={close}
              aria-label="بستن"
              className="w-9 h-9 flex items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
            >
              <X strokeWidth={1.75} />
            </button>
          </div>

          {/* content */}
          <div className="flex-1 space-y-5 overflow-y-auto overflow-x-hidden p-4 scrollbar-none [&::-webkit-scrollbar]:hidden">
            {/* account */}
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 rounded-lg bg-soft-tint p-3 text-on-soft-tint">
                  <User size={20} strokeWidth={1.75} />
                  <span className="text-label-lg font-label">
                    {user.name || "حساب کاربری"}
                  </span>
                </div>

                <div className="flex gap-2">
                  <Link
                    href={isAdmin ? "/control-panel" : "/dashboard"}
                    onClick={close}
                    className="flex flex-1 items-center justify-center rounded-md border border-border-subtle py-2.5 text-label-lg font-label text-text-primary hover:border-primary transition-colors duration-state-change"
                  >
                    {isAdmin ? "داشبورد ادمین" : "داشبورد"}
                  </Link>

                  {/* logout button */}
                  {/* later i will add action={logoutAction} to form element */}
                  <form >
                    <button
                      type="submit"
                      className="rounded-md border border-border-subtle px-5 py-2.5 text-label-lg font-label text-red-700 hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
                    >
                      خروج
                    </button>
                  </form>
                </div>
              </div>
            ) : (
              <Link
                href="/login-register"
                onClick={close}
                className="flex items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change"
              >
                <User size={20} strokeWidth={1.75} />
                ورود / ثبت نام
              </Link>
            )}

            {/* links */}
            <nav className="flex flex-col">
              {topLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="border-b border-border-subtle py-3 text-label-lg font-label text-text-primary hover:text-primary transition-colors duration-state-change"
                >
                  {link.title}
                </Link>
              ))}

              {/* accordion groups */}
              {groups.map((group) => {
                const isOpen = openGroup === group.title;

                return (
                  <div
                    key={group.title}
                    className="border-b border-border-subtle"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenGroup(isOpen ? null : group.title)}
                      aria-expanded={isOpen}
                      className={`flex w-full items-center justify-between py-3 text-label-lg font-label hover:text-primary transition-colors duration-state-change cursor-pointer ${isOpen ? "text-primary" : "text-text-primary"}`}
                    >
                      {group.title}
                      <ChevronDown
                        size={18}
                        strokeWidth={1.75}
                        className={`transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>

                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                    >
                      <div
                        className={`overflow-hidden transition-[visibility] duration-300 ${isOpen ? "visible" : "invisible"}`}
                      >
                        <div className="flex flex-col gap-1 pb-3">
                          {group.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={close}
                              className="rounded-md px-3 py-2 text-body-md font-body text-text-secondary hover:bg-surface-muted hover:text-primary transition-colors duration-state-change"
                            >
                              {link.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {pageLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="border-b border-border-subtle py-3 text-label-lg font-label text-text-primary hover:text-primary transition-colors duration-state-change"
                >
                  {link.title}
                </Link>
              ))}
            </nav>
          </div>

          {/* contact and socials */}
          <div className="space-y-3 border-t border-border-subtle p-4">
            <a
              href="tel:09194059217"
              className="flex items-center gap-2 text-body-md font-body text-text-secondary hover:text-primary transition-colors duration-state-change"
            >
              <FaPhone size={18} strokeWidth={1.75} />
              <span dir="ltr">09194059217</span>
            </a>
            <p className="text-caption font-caption text-text-secondary">
              ساعت کاری: 09:00 الی 20:00
            </p>

            <div className="flex items-center justify-end gap-3">
              <a href="#" aria-label="اینستاگرام">
                <FaInstagram className="size-5 opacity-50 hover:opacity-100" />
              </a>
              <a href="#" aria-label="تلگرام">
                <RiTelegram2Fill className="size-5 opacity-50 hover:opacity-100" />
              </a>
              <a href="#" aria-label="ایکس">
                <RiTwitterXLine className="size-5 opacity-50 hover:opacity-100" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}