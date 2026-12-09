"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { adminNav } from "@/data/admin-navigation";

const ROOT = "/control-panel";

type AdminNavLinksProps = {
  onNavigate?: () => void; // closes the mobile drawer
};

export function AdminNavLinks({ onNavigate }: AdminNavLinksProps) {
  const pathname = usePathname();

  // the dashboard link must not stay active on every inner page
  const isActive = (href: string) =>
    href === ROOT
      ? pathname === ROOT
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav aria-label="منوی پنل مدیریت">
      <ul className="space-y-1">
        {adminNav.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-label-lg transition-colors duration-state-change ${
                  active
                    ? "bg-soft-tint text-primary"
                    : "text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                }`}
              >
                <Icon size={20} strokeWidth={1.75} aria-hidden="true" />
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}