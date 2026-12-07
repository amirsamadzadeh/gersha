import type { ReactNode } from "react";

type CheckoutCardProps = {
  title: string;
  className?: string;
  children: ReactNode;
};

export function CheckoutCard({
  title,
  className = "",
  children,
}: CheckoutCardProps) {
  return (
    <section
      className={`space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5 ${className}`}
    >
      <h2 className="text-headline-sm text-text-primary">{title}</h2>
      {children}
    </section>
  );
}