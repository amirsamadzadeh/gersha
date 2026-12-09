import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { PageShell } from "@/components/static/PageShell";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "تماس با ما",
  description:
    "راه‌های ارتباط با گرشا: شماره تماس، ایمیل، آدرس و ساعت کاری. پاسخگوی سوالات شما درباره سفارش و خرید قسطی هستیم.",
  alternates: { canonical: "/contact-us" },
};

type ContactCard = {
  icon: LucideIcon;
  title: string;
  value: string;
  href?: string;
  ltr?: boolean;
};

const cards: ContactCard[] = [
  {
    icon: Phone,
    title: "تلفن تماس",
    value: site.phone,
    href: `tel:${site.phone}`,
    ltr: true,
  },
  {
    icon: Mail,
    title: "ایمیل",
    value: site.email,
    href: `mailto:${site.email}`,
    ltr: true,
  },
  { icon: MapPin, title: "آدرس", value: site.address },
  { icon: Clock, title: "ساعت کاری", value: site.hours },
];

export default function ContactPage() {
  return (
    <PageShell
      title="تماس با گرشا"
      intro="برای پرسش درباره سفارش، انتخاب مدل یا پیگیری ارسال با ما در تماس باشید."
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "تماس با گرشا",
          url: `${site.url}/contact-us`,
          mainEntity: {
            "@type": "Organization",
            name: site.name,
            telephone: site.phoneIntl,
            email: site.email,
            address: {
              "@type": "PostalAddress",
              addressLocality: site.city,
              addressCountry: "IR",
            },
          },
        }}
      />

      <ul className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <li
              key={card.title}
              className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-card p-5"
            >
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-soft-tint text-primary">
                <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <div className="min-w-0 space-y-1">
                <h2 className="text-caption text-text-secondary">
                  {card.title}
                </h2>
                {card.href ? (
                  <a
                    href={card.href}
                    dir={card.ltr ? "ltr" : undefined}
                    className="block text-label-lg text-text-primary transition-colors duration-state-change hover:text-primary"
                  >
                    {card.value}
                  </a>
                ) : (
                  <p className="text-label-lg text-text-primary">
                    {card.value}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="max-w-3xl text-body-md text-text-secondary">
        پاسخ بسیاری از سوالات را می‌توانید در{" "}
        <Link
          href="/faq"
          className="text-primary transition-colors duration-state-change hover:text-primary-hover"
        >
          سوالات متداول
        </Link>{" "}
        و{" "}
        <Link
          href="/return-policy"
          className="text-primary transition-colors duration-state-change hover:text-primary-hover"
        >
          شرایط بازگشت کالا
        </Link>{" "}
        پیدا کنید.
      </p>
    </PageShell>
  );
}