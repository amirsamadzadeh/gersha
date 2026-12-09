import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Factory, PackageCheck, ShieldCheck } from "lucide-react";
import { ContentSections } from "@/components/static/ContentSections";
import type { ContentSection } from "@/components/static/ContentSections";
import { PageShell } from "@/components/static/PageShell";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/data/site";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "درباره ما",
  description:
    "گرشا، تولیدکننده و فروشگاه تخصصی لباس زیر زنانه با سال‌ها تجربه در تولید. خرید قسطی با اسنپ‌پی و ارسال محرمانه به سراسر ایران.",
  alternates: { canonical: "/about-us" },
};

const sections: ContentSection[] = [
  {
    title: "داستان گرشا",
    paragraphs: [
      `گرشا یک برند تخصصی لباس زیر زنانه است که با ${formatNumber(site.experienceYears)} سال تجربه در تولید، مدل‌های متنوع سوتین و ست را در کارگاه خودش تولید می‌کند.`,
      "هدف ما این است که انتخاب لباس زیر مناسب برای هر خانم ساده و مطمئن باشد: مدل‌ها بر اساس نوع و کاپ دسته‌بندی شده‌اند، تصویر و مشخصات هر محصول شفاف است و خرید با پرداخت قسطی و ارسال محرمانه انجام می‌شود.",
    ],
  },
];

const values = [
  {
    icon: Factory,
    title: "تولید در کارگاه خودمان",
    text: "از برش پارچه تا دوخت نهایی در کارگاه گرشا انجام می‌شود، پس کیفیت هر مدل را می‌شناسیم و پاسخگوی آن هستیم.",
  },
  {
    icon: ShieldCheck,
    title: "کیفیت و راحتی",
    text: "پارچه‌های نرم، دوخت دقیق و فرم‌های متنوع از کاپ A تا D، برای انتخاب مناسب‌ترین مدل.",
  },
  {
    icon: PackageCheck,
    title: "ارسال محرمانه",
    text: "بسته‌بندی ساده و پلمپ بهداشتی، بدون درج نام یا تصویر محصول روی جعبه.",
  },
  {
    icon: CreditCard,
    title: "خرید قسطی",
    text: "امکان پرداخت در ۴ قسط بدون سود با اسنپ‌پی، تا خرید برایتان راحت‌تر باشد.",
  },
];

export default function AboutPage() {
  return (
    <PageShell
      title="درباره گرشا"
      intro="فروشگاه و کارگاه تخصصی لباس زیر زنانه"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: site.name,
          url: site.url,
          logo: `${site.url}/LogoDesktop.png`,
          telephone: site.phoneIntl,
          email: site.email,
          address: {
            "@type": "PostalAddress",
            addressLocality: site.city,
            addressCountry: "IR",
          },
        }}
      />

      <ContentSections sections={sections} />

      {/* values */}
      <section aria-labelledby="why-title" className="space-y-4">
        <h2 id="why-title" className="text-headline-sm text-text-primary">
          چرا گرشا؟
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => {
            const Icon = value.icon;

            return (
              <li
                key={value.title}
                className="space-y-3 rounded-lg border border-border-subtle bg-surface-card p-5"
              >
                <span className="flex size-11 items-center justify-center rounded-full bg-soft-tint text-primary">
                  <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="text-label-lg text-text-primary">
                  {value.title}
                </h3>
                <p className="text-body-md text-text-secondary">{value.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <div>
        <Link
          href="/products"
          className="inline-flex rounded-md bg-primary px-6 py-3 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
        >
          مشاهده محصولات
        </Link>
      </div>
    </PageShell>
  );
}