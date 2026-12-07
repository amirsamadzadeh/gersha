import type { FormEvent } from "react";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

type NameStepProps = {
  firstName: string;
  lastName: string;
  loading: boolean;
  onFirstNameChange: (value: string) => void;
  onLastNameChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  onSkip: () => void;
};

export function NameStep({
  firstName,
  lastName,
  loading,
  onFirstNameChange,
  onLastNameChange,
  onSubmit,
  onSkip,
}: NameStepProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5 text-center">
      <div className="space-y-1">
        <h1 className="text-headline-sm font-headline text-text-primary">
          چند لحظه دیگر تا ورود
        </h1>
        <p className="text-body-md font-body text-text-secondary">
          اسمت رو بهمون بگو تا تجربه بهتری برات بسازیم
        </p>
      </div>

      <div className="space-y-3 text-right">
        <div className="space-y-2">
          <label
            htmlFor="firstName"
            className="block text-label-lg font-label text-text-primary"
          >
            نام
          </label>
          <Input
            id="firstName"
            type="text"
            autoFocus
            value={firstName}
            onChange={(e) => onFirstNameChange(e.target.value)}
            placeholder="مثلا نگار"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="lastName"
            className="block text-label-lg font-label text-text-primary"
          >
            نام خانوادگی
          </label>
          <Input
            id="lastName"
            type="text"
            value={lastName}
            onChange={(e) => onLastNameChange(e.target.value)}
            placeholder="مثلا احمدی"
          />
        </div>
      </div>

      <Button type="submit" loading={loading}>
        تکمیل ثبت‌نام
      </Button>

      <button
        type="button"
        onClick={onSkip}
        className="flex w-full items-center justify-center gap-1 text-label-lg font-label text-text-secondary hover:text-text-primary transition-colors duration-state-change cursor-pointer"
      >
        فعلا رد کن
        <ChevronRight size={16} />
      </button>
    </form>
  );
}