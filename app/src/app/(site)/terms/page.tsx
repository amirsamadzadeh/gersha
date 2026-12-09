import type { Metadata } from "next";
import { ContentSections } from "@/components/static/ContentSections";
import { PageShell } from "@/components/static/PageShell";
import { legalUpdatedAt, terms } from "@/data/legal";

export const metadata: Metadata = {
  title: "قوانین و مقررات",
  description:
    "قوانین و مقررات استفاده از فروشگاه گرشا شامل حساب کاربری، قیمت و موجودی، پرداخت، ارسال و بازگشت کالا.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell
      title="قوانین و مقررات"
      intro="شرایط استفاده از وب‌سایت و خرید از گرشا"
      updatedAt={legalUpdatedAt}
    >
      <ContentSections sections={terms} />
    </PageShell>
  );
}