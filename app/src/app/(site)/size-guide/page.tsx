import type { Metadata } from "next";
import Link from "next/link";
import { ContentSections } from "@/components/static/ContentSections";
import type { ContentSection } from "@/components/static/ContentSections";
import { PageShell } from "@/components/static/PageShell";

export const metadata: Metadata = {
  title: "راهنمای خرید سوتین",
  description:
    "راهنمای انتخاب سوتین: تفاوت سوتین فنردار، بدون فنر، بدون درز، اسفنجی و توری، و توضیح کاپ‌های A تا D برای انتخاب مدل مناسب.",
  alternates: { canonical: "/size-guide" },
};

const braTypes = [
  {
    slug: "underwire",
    title: "فنردار",
    text: "زیر کاپ فنر نرم دارد و فرم‌دهی و حمایت بیشتری می‌دهد. گزینه‌ی رایجی برای لباس‌های اندامی و استفاده‌ی بیرون از خانه است.",
  },
  {
    slug: "wireless",
    title: "بدون فنر",
    text: "سبک‌تر و انعطاف‌پذیرتر است و برای استفاده‌ی طولانی و روزمره راحتی بیشتری دارد.",
  },
  {
    slug: "seamless",
    title: "پرسی (بدون درز)",
    text: "کاپ بدون درز دارد و زیر لباس‌های چسبان کمتر دیده می‌شود.",
  },
  {
    slug: "padded",
    title: "اسفنجی",
    text: "داخل کاپ اسفنج دارد و فرم و پوشش بیشتری می‌دهد.",
  },
  {
    slug: "lace",
    title: "توری و دانتل",
    text: "ظاهر ظریف‌تر و زیباتری دارد و برای مناسبت‌ها و استفاده‌ی خاص محبوب است.",
  },
  {
    slug: "sets",
    title: "سوتین ست",
    text: "سوتین و پایین هماهنگ در یک ست؛ مناسب هدیه یا زمانی که ظاهر یکدست می‌خواهید.",
  },
];

const cups = [
  { label: "کاپ A", text: "فرم طبیعی و سبک" },
  { label: "کاپ B", text: "پرطرفدارترین فرم در گرشا" },
  { label: "کاپ C", text: "پوشش و حمایت کامل" },
  { label: "کاپ D", text: "بندهای پهن و راحت" },
];

const tips: ContentSection[] = [
  {
    title: "نکاتی برای انتخاب",
    list: [
      "برای استفاده‌ی طولانی و روزمره، مدل‌های بدون فنر و بدون درز معمولاً راحت‌ترند.",
      "برای فرم‌دهی بیشتر و لباس‌های اندامی، مدل‌های فنردار یا اسفنجی انتخاب‌های رایجی هستند.",
      "حرف کاپ نشان‌دهنده‌ی حجم نسبت به اندازه‌ی دور زیر سینه است و ممکن است بین مدل‌ها کمی فرق کند؛ مشخصات صفحه‌ی هر محصول را هم بخوانید.",
      "پیش از باز کردن بسته، سایز و کاپ را بررسی کنید؛ پس از باز شدن پلمپ بهداشتی امکان بازگشت کالا وجود ندارد.",
    ],
  },
];

export default function SizeGuidePage() {
  return (
    <PageShell
      title="راهنمای خرید سوتین"
      intro="با تفاوت مدل‌ها و کاپ‌ها آشنا شوید تا انتخاب مناسب‌تری داشته باشید."
    >
      {/* bra types */}
      <section aria-labelledby="types-title" className="space-y-4">
        <h2 id="types-title" className="text-headline-sm text-text-primary">
          انواع سوتین
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {braTypes.map((type) => (
            <li
              key={type.slug}
              className="flex flex-col gap-3 rounded-lg border border-border-subtle bg-surface-card p-5"
            >
              <h3 className="text-label-lg text-text-primary">{type.title}</h3>
              <p className="flex-1 text-body-md text-text-secondary">
                {type.text}
              </p>
              <Link
                href={`/products?category=${type.slug}`}
                className="text-label-lg text-primary transition-colors duration-state-change hover:text-primary-hover"
              >
                مشاهده مدل‌های {type.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* cups */}
      <section aria-labelledby="cups-title" className="space-y-4">
        <h2 id="cups-title" className="text-headline-sm text-text-primary">
          کاپ‌ها
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cups.map((cup) => (
            <li
              key={cup.label}
              className="space-y-1 rounded-lg border border-border-subtle bg-surface-card p-5"
            >
              <h3 className="text-label-lg text-primary">{cup.label}</h3>
              <p className="text-body-md text-text-secondary">{cup.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <ContentSections sections={tips} />

      <p className="max-w-3xl text-body-md text-text-secondary">
        در انتخاب سایز مطمئن نیستید؟{" "}
        <Link
          href="/contact-us"
          className="text-primary transition-colors duration-state-change hover:text-primary-hover"
        >
          با ما تماس بگیرید
        </Link>{" "}
        تا کمکتان کنیم.
      </p>
    </PageShell>
  );
}