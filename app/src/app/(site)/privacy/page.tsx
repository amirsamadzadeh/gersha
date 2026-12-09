import type { Metadata } from "next";
import { ContentSections } from "@/components/static/ContentSections";
import { PageShell } from "@/components/static/PageShell";
import { legalUpdatedAt, privacy } from "@/data/legal";

export const metadata: Metadata = {
  title: "حریم خصوصی",
  description:
    "سیاست حریم خصوصی گرشا: اطلاعاتی که جمع‌آوری می‌کنیم، نحوه‌ی استفاده و اشتراک آن و حقوق شما.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell
      title="حریم خصوصی"
      intro="نحوه‌ی جمع‌آوری و استفاده از اطلاعات شما در گرشا"
      updatedAt={legalUpdatedAt}
    >
      <ContentSections sections={privacy} />
    </PageShell>
  );
}