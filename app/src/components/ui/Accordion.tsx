import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type AccordionProps = {
  title: string;
  defaultOpen?: boolean;
  headingLevel?: "h2" | "h3";
  children: ReactNode;
};


export function Accordion({
  title,
  defaultOpen = false,
  headingLevel: Heading = "h2",
  children,
}: AccordionProps) {
  return (
    <details
        open={defaultOpen}
        suppressHydrationWarning
        className="group border-b border-border-subtle"
        >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 [&::-webkit-details-marker]:hidden">
        <Heading className="text-label-lg text-text-primary">{title}</Heading>
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          className="shrink-0 text-text-secondary transition-transform duration-300 group-open:rotate-180"
        />
      </summary>
      <div className="pb-4">{children}</div>
    </details>
  );
}