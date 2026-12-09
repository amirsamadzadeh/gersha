import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

type PageShellProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

export function PageShell({ title, intro, children }: PageShellProps) {
  return (
    <div className="container-page space-y-6 py-6 lg:space-y-8 lg:py-10">
      <Breadcrumbs items={[{ title: "صفحه اصلی", href: "/" }, { title }]} />

      <header className="max-w-3xl space-y-3">
        <h1 className="text-headline-md text-text-primary text-balance">
          {title}
        </h1>
        {intro ? (
          <p className="text-body-md text-text-secondary">{intro}</p>
        ) : null}
      </header>

      {children}
    </div>
  );
}