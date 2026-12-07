"use client";

import { Toaster } from "sonner";
import { CircleAlert, CircleCheck } from "lucide-react";

export function AppToaster() {
  return (
    <Toaster
      dir="rtl"
      position="top-right"
      offset={24}
      icons={{
        success: (
          <CircleCheck
            size={20}
            strokeWidth={2}
            className="fill-primary text-on-primary"
          />
        ),
        error: (
          <CircleAlert
            size={20}
            strokeWidth={2}
            className="fill-danger text-on-danger"
          />
        ),
      }}
      toastOptions={{
        classNames: {
          toast:
            "bg-surface-card! border-border-subtle! text-primary! rounded-lg! shadow-md! px-4! py-3! gap-3!! text-body-md!",
          description: "text-text-secondary!",
          actionButton: "bg-primary! text-on-primary! rounded-md!",
        },
      }}
      
    />
  );
}