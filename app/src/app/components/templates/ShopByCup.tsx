import Link from "next/link";
import { ArrowLeft } from "lucide-react";


type Cup = {
  name: string;
  slug: string;
  description: string;
  highlight?: boolean;
};

const cups: Cup[] = [
  {
    name: "کاپ B",
    slug: "B",
    description: "پرطرفدارترین فرم",
  },
  {
    name: "کاپ C",
    slug: "C",
    description: "پوشش و حمایت کامل",
  },
  {
    name: "کاپ D",
    slug: "D",
    description: "بندهای پهن و راحت",
  },
];

export const ShopByCup = () => {
  return (
    <section id="by-cup" className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6 mt-10">
      {/* caption */}
      <div className="flex items-end justify-between gap-4">
        <h2 className="text-md font-bold sm:text-lg text-text-primary whitespace-nowrap">
          خرید بر اساس کاپ
        </h2>
        {/* <Link
          href="#value-strip"
          className="text-sm sm:text-md font-medium text-primary hover:text-primary-hover transition-colors duration-state-change"
        >
          راهنمای انتخاب کاپ
        </Link> */}
      </div>

      {/* cup boxes */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cups.map((cup) => (
          <Link
            key={cup.slug}
            href={`/products?cup=${cup.slug}`}
            className={`border rounded-lg p-5 flex items-center justify-between transition-colors duration-state-change ${
              cup.highlight
                ? "bg-soft-tint border-primary"
                : "bg-surface-card border-border-subtle hover:border-primary"
            }`}
          >
            <div className="space-y-0.5">
              <div
                className={`text-headline-sm font-headline ${cup.highlight ? "text-on-soft-tint" : "text-text-primary"}`}
              >
                {cup.name}
              </div>
              <div
                className={`text-caption font-caption ${cup.highlight ? "text-on-soft-tint" : "text-text-secondary"}`}
              >
                {cup.description}
              </div>
            </div>
            <span
              className={`material-symbols-outlined text-xl ${cup.highlight ? "text-on-soft-tint" : "text-primary"}`}
            >
              <ArrowLeft strokeWidth={1.75} />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
