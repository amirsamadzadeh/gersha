import Image from "next/image";
import Link from "next/link";
import { AdminNavLinks } from "./AdminNavLinks";
import { AdminProfile } from "./AdminProfile";

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-e border-border-subtle bg-surface-card lg:sticky lg:top-0 lg:flex lg:h-dvh">
      <div className="flex items-center gap-2 p-5">
        <Link href="/control-panel">
          <Image
            src="/LogoDesktop.png"
            width={105}
            height={30}
            alt="لوگوی گرشا"
          />
        </Link>
        <span className="rounded-full bg-soft-tint px-2.5 py-0.5 text-caption text-primary">
          کارگاه
        </span>
      </div>

      <div className="scrollbar-subtle flex-1 overflow-y-auto px-3 py-2">
        <AdminNavLinks />
      </div>

      <div className="border-t border-border-subtle p-4">
        <AdminProfile />
      </div>
    </aside>
  );
}