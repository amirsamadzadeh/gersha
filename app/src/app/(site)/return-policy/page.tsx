import type { Metadata } from "next";
import { ContentSections } from "@/components/static/ContentSections";
import { PageShell } from "@/components/static/PageShell";
import { legalUpdatedAt, returnPolicy } from "@/data/legal";

export const metadata: Metadata = {
  title: "شرایط بازگشت کالا",
  description:
    "شرایط بازگشت کالا در گرشا: مهلت ۷ روزه، شرط سالم بودن پلمپ بهداشتی، بازگشت وجه و تعویض کالای معیوب.",
  alternates: { canonical: "/return-policy" },
};

export default function ReturnPolicyPage() {
  return (
    <PageShell
      title="شرایط بازگشت کالا"
      intro="مهلت و شرایط بازگشت سفارش‌ها در گرشا"
      updatedAt={legalUpdatedAt}
    >
      <ContentSections sections={returnPolicy} />
    </PageShell>
  );
}