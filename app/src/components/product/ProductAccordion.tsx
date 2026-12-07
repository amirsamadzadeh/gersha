import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type ProductAccordionProps = {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
};

// native <details>: no js needed, content stays in the html for seo
export function ProductAccordion({
  title,
  defaultOpen = false,
  children,
}: ProductAccordionProps) {
  return (
    <details open={defaultOpen} className="group border-b border-border-subtle">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 [&::-webkit-details-marker]:hidden">
        <h2 className="text-label-lg text-text-primary">{title}</h2>
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          className="text-text-secondary transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}