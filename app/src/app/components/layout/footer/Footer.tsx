import type { ComponentType } from "react";
import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FaInstagram } from "react-icons/fa6";
import { RiTelegram2Fill, RiTwitterXLine } from "react-icons/ri";
import ScrollToTop from "@/app/components/ui/ScrollToTop";
import { categories } from "@/data/categories";
import { FooterColumn } from "./FooterColumn";
import type { LinkGroup } from "./FooterColumn";
import { EnamadBadge } from "./EnamadBadge";

type ContactItem = {
  icon: LucideIcon;
  text: string;
  href?: string;
};

type Social = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

const description =
  "گرشا یک فروشگاه تخصصی لباس زیر زنانه است که با هدف ارائه محصولات با کیفیت و متنوع به مشتریان خود فعالیت می‌کند. ما به دنبال ایجاد تجربه خریدی راحت و مطمئن برای شما هستیم.";

const linkGroups: LinkGroup[] = [
  {
    title: "دسته‌بندی محصولات",
    links: categories.map((category) => ({
      title: category.title,
      href: `/products?category=${category.slug}`,
    })),
  },
  {
    title: "راهنمای خرید",
    links: [
      { title: "راهنمای سایز", href: "/size-guide" },
      { title: "شرایط بازگشت کالا", href: "/return-policy" },
      { title: "سوالات متداول", href: "/faq" },
      { title: "قوانین و مقررات", href: "/terms" },
    ],
  },
  {
    title: "گرشا",
    links: [
      { title: "محصولات", href: "/products" },
      { title: "درباره ما", href: "/about-us" },
      { title: "تماس با ما", href: "/contact-us" },
    ],
  },
  {
    title: "حساب کاربری",
    links: [
      { title: "سفارش‌های من", href: "/dashboard/orders" },
      { title: "اطلاعات حساب", href: "/dashboard/profile" },
      { title: "آدرس‌ها", href: "/dashboard/addresses" },
      { title: "علاقه‌مندی‌ها", href: "/dashboard/wishlist" },
    ],
  },
];

const contactItems: ContactItem[] = [
  { icon: MapPin, text: "تهران، محلاتی" },
  { icon: Phone, text: "09194059217", href: "tel:09194059217" },
  { icon: Clock, text: "ساعت کاری: 09:00 الی 20:00" },
  { icon: Mail, text: "info@test.com", href: "mailto:info@test.com" },
];

const socials: Social[] = [
  { label: "اینستاگرام", href: "#", icon: FaInstagram },
  { label: "تلگرام", href: "#", icon: RiTelegram2Fill },
  { label: "ایکس", href: "#", icon: RiTwitterXLine },
];

export function Footer() {
  const year = new Date().toLocaleDateString("fa-IR", { year: "numeric" });

  return (
    <footer
      dir="rtl"
      className="mt-12 border-t border-border-subtle bg-surface-card"
    >
      <div className="container-page pt-10 lg:pt-14">
        {/* brand and links */}
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-12 lg:gap-10">
          {/* brand and contact */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/LogoDesktop.png"
                width={105}
                height={30}
                alt="لوگوی گرشا"
              />
            </Link>

            <p className="max-w-sm text-body-md font-body text-text-secondary">
              {description}
            </p>

            <ul className="space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <li
                    key={item.text}
                    className="flex items-center gap-3 text-body-md font-body text-text-secondary"
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.75}
                      className="shrink-0 text-primary"
                    />
                    {item.href ? (
                      <a
                        href={item.href}
                        dir="ltr"
                        className="hover:text-primary transition-colors duration-state-change"
                      >
                        {item.text}
                      </a>
                    ) : (
                      <span>{item.text}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* link groups */}
          <div className="grid grid-cols-1 lg:col-span-8 lg:grid-cols-4 lg:gap-8">
            {linkGroups.map((group) => (
              <FooterColumn key={group.title} group={group} />
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-6 flex flex-col gap-6 py-6 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:border-t lg:border-border-subtle">
          <p className="order-last text-caption font-caption text-text-secondary lg:order-first">
            © {year} گرشا — تمامی حقوق محفوظ است.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-6 lg:justify-end">
            <EnamadBadge />

            {/* socials */}
            <div className="flex items-center gap-3">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-9 items-center justify-center rounded-full border border-border-subtle text-text-secondary hover:border-primary hover:text-primary transition-colors duration-state-change"
                  >
                    <Icon className="size-4" />
                  </a>
                );
              })}
            </div>

            <ScrollToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}