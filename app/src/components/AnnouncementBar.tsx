import Link from "next/link";
import { getAdminDiscounts } from "@/data/admin-discounts";

const toneClass = {
  primary: "bg-primary text-on-primary",
  snapppay: "bg-snapppay-bg text-on-snapppay-bg",
  dark: "bg-neutral-900 text-white",
};

export async function AnnouncementBar() {
  const { announcement } = await getAdminDiscounts();
  if (!announcement.enabled || !announcement.text.trim()) return null;

  return (
    <div
      className={`w-full px-4 py-2 text-center text-caption ${toneClass[announcement.tone]}`}
    >
      <div className="container-page flex flex-wrap items-center justify-center gap-2">
        <span>{announcement.text}</span>
        {announcement.linkLabel && announcement.linkHref && (
          <Link
            href={announcement.linkHref}
            className="font-semibold underline underline-offset-4"
          >
            {announcement.linkLabel}
          </Link>
        )}
      </div>
    </div>
  );
}
