import type { Metadata } from "next";
import { PageShell } from "@/components/static/PageShell";
import { Accordion } from "@/components/ui/Accordion";
import { faqGroups } from "@/data/faq";

export const metadata: Metadata = {
  title: "سوالات متداول",
  description:
    "پاسخ پرسش‌های رایج درباره‌ی خرید قسطی با اسنپ‌پی، ارسال محرمانه، انتخاب کاپ و سایز و شرایط بازگشت کالا در گرشا.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <PageShell
      title="سوالات متداول"
      intro="پاسخ رایج‌ترین پرسش‌های شما درباره‌ی خرید از گرشا."
    >
      <div className="max-w-3xl space-y-8">
        {faqGroups.map((group, index) => (
          <section key={group.title} aria-labelledby={`faq-group-${index}`}>
            <h2
              id={`faq-group-${index}`}
              className="mb-2 text-headline-sm text-text-primary"
            >
              {group.title}
            </h2>
            <div className="border-t border-border-subtle">
              {group.items.map((item) => (
                <Accordion key={item.q} title={item.q} headingLevel="h3">
                  <p className="text-body-md text-text-secondary">{item.a}</p>
                </Accordion>
              ))}
            </div>
          </section>
        ))}
      </div>
    </PageShell>
  );
}