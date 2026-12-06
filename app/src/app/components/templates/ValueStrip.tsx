import type { ComponentType } from "react";
import { Box, CreditCard } from "lucide-react";
import { TbRuler3 } from "react-icons/tb";

type Value = {
  icon: ComponentType<{ className?: string }>;
  iconColor: string;
  title: string;
  description: string;
  snapppay?: boolean;
};

const values: Value[] = [
  {
    icon: Box,
    iconColor: "text-primary",
    title: "بسته‌بندی دربسته",
    description:
      "سفارش شما در بسته‌ای ساده و بدون هیچ نشانی از محتوا، درب منزل تحویل داده می‌شود.",
  },
  {
    icon: CreditCard,
    iconColor: "text-snapppay",
    title: "۴ قسط اسنپ‌پی",
    description:
      "پرداخت در ۴ قسط ماهانه بدون سود و ضامن با اعتبار اسنپ‌پی.",
    snapppay: true,
  },
  {
    icon: TbRuler3,
    iconColor: "text-sage",
    title: "مشاوره انتخاب سایز",
    description:
      "قبل از خرید، سایز بند و کاپ مناسب خودت را با کمک راهنمای ما پیدا کن.",
  },
];

export function ValueStrip() {
  return (
    <div id="value-strip" className="max-w-7xl mx-auto px-6 lg:px-8 mt-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {values.map((value) => {
          const Icon = value.icon;
          return (
            <div
              key={value.title}
              className={`border border-border-subtle rounded-lg p-6 flex items-start gap-4 ${
                value.snapppay ? "bg-snapppay-bg" : "bg-surface-card"
              }`}
            >
              <Icon className={`size-6 shrink-0 ${value.iconColor}`} />
              <div className="space-y-1">
                <div
                  className={`text-label-lg font-label ${value.snapppay ? "text-on-snapppay-bg" : "text-text-primary"}`}
                >
                  {value.title}
                </div>
                <p
                  className={`text-caption font-caption ${value.snapppay ? "text-on-snapppay-bg" : "text-text-secondary"}`}
                >
                  {value.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}