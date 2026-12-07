"use client";

import { Suspense } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

type NavLink = {
  title: string;
  href: string;
};

const navLinks: NavLink[] = [
  { title: "سوتین تک", href: "/products" },
  { title: "سوتین ست", href: "/products?category=sets" },
  { title: "بر اساس کاپ", href: "/#by-cup" },
  { title: "راهنمای سایز", href: "/size-guide" },
];

function LinksList({ isActive }: { isActive: (href: string) => boolean }) {
  return (
    <ul className="flex items-center gap-8">
      {navLinks.map((link) => (
        <li key={link.title}>
          <Link
            href={link.href}
            className={`text-label-lg font-label hover:text-primary transition-colors duration-state-change ${isActive(link.href) ? "text-primary" : "text-text-secondary"}`}
          >
            {link.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ActiveLinksList() {
  const pathname = usePathname();
  const category = useSearchParams().get("category");

  const isActive = (href: string) => {
    if (href.includes("#")) return false;
    const url = new URL(href, "http://local");
    return (
      pathname === url.pathname &&
      url.searchParams.get("category") === category
    );
  };

  return <LinksList isActive={isActive} />;
}

export function NavLinks() {
  return (
    <Suspense fallback={<LinksList isActive={() => false} />}>
      <ActiveLinksList />
    </Suspense>
  );
}