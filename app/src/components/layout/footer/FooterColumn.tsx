"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export type FooterLink = {
  title: string;
  href: string;
};

export type LinkGroup = {
  title: string;
  links: FooterLink[];
};

// accordion on mobile, plain column on desktop
export function FooterColumn({ group }: { group: LinkGroup }) {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <div className="border-b border-border-subtle lg:border-b-0">
      {/* title */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className={`flex w-full items-center justify-between py-3 text-label-lg font-label transition-colors duration-state-change cursor-pointer lg:pointer-events-none lg:cursor-default lg:py-0 lg:pb-4 lg:text-text-primary ${open ? "text-primary" : "text-text-primary"}`}
      >
        {group.title}
        <ChevronDown
          size={18}
          strokeWidth={1.75}
          className={`transition-transform duration-300 lg:hidden ${open ? "rotate-180" : ""}`}
        />
      </button>

      {/* links */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 lg:grid-rows-[1fr] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div
          className={`overflow-hidden transition-[visibility] duration-300 lg:visible ${open ? "visible" : "invisible"}`}
        >
          <div className="flex flex-col gap-2.5 pb-4 lg:pb-0">
            {group.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-body-md font-body text-text-secondary hover:text-primary transition-colors duration-state-change"
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}