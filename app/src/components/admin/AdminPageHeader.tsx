import type { ReactNode } from "react";

type AdminPageHeaderProps = {
  title: string;
  description?: string;
  action?: ReactNode;
};

export function AdminPageHeader({
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <h1 className="text-headline-md text-text-primary">{title}</h1>
        {description ? (
          <p className="text-body-md text-text-secondary">{description}</p>
        ) : null}
      </div>
      {action}
    </header>
  );
}