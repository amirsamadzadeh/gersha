import { UserRound } from "lucide-react";
import { adminProfile } from "@/data/admin-navigation";

export function AdminProfile() {
  return (
    <div className="flex items-center gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-soft-tint text-primary">
        <UserRound size={20} strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="truncate text-label-lg text-text-primary">
          {adminProfile.workshop}
        </p>
        <p className="truncate text-caption text-text-secondary">
          {adminProfile.role}: {adminProfile.name}
        </p>
      </div>
    </div>
  );
}