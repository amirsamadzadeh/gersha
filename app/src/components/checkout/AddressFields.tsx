import type { ChangeEvent, ReactNode } from "react";
import { Input } from "@/components/ui/Input";
import type { AddressErrors, AddressValues } from "@/data/checkout";

type AddressFieldsProps = {
  values: AddressValues;
  errors: AddressErrors;
  onChange: (name: keyof AddressValues, value: string) => void;
};

type FieldProps = {
  id: keyof AddressValues;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
};

function Field({ id, label, error, className = "", children }: FieldProps) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label htmlFor={id} className="block text-label-lg text-text-primary">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="text-caption text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

const errorBorder = "aria-invalid:border-danger";

export function AddressFields({ values, errors, onChange }: AddressFieldsProps) {
  const bind = (id: keyof AddressValues) => ({
    id,
    name: id,
    value: values[id],
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      onChange(id, e.target.value),
  });

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Field id="fullName" label="نام و نام خانوادگی گیرنده" error={errors.fullName}>
        <Input
          {...bind("fullName")}
          autoComplete="name"
          placeholder="مثلا سارا محمدی"
          className={errorBorder}
        />
      </Field>

      <Field id="mobile" label="شماره موبایل گیرنده" error={errors.mobile}>
        <Input
          {...bind("mobile")}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          dir="ltr"
          placeholder="09123456789"
          className={`${errorBorder} text-end`}
        />
      </Field>

      <Field id="province" label="استان" error={errors.province}>
        <Input
          {...bind("province")}
          autoComplete="address-level1"
          placeholder="مثلا تهران"
          className={errorBorder}
        />
      </Field>

      <Field id="city" label="شهر" error={errors.city}>
        <Input
          {...bind("city")}
          autoComplete="address-level2"
          placeholder="مثلا تهران"
          className={errorBorder}
        />
      </Field>

      <Field
        id="address"
        label="آدرس دقیق پستی"
        error={errors.address}
        className="sm:col-span-2"
      >
        <textarea
          {...bind("address")}
          autoComplete="street-address"
          placeholder="خیابان، کوچه، پلاک و واحد"
          className={`min-h-24 w-full resize-y rounded-md border border-border-subtle bg-surface-canvas p-4 text-body-md text-text-primary placeholder:text-text-muted outline-none transition-colors duration-state-change focus:border-primary ${errorBorder}`}
        />
      </Field>

      <Field id="postalCode" label="کد پستی (۱۰ رقمی)" error={errors.postalCode}>
        <Input
          {...bind("postalCode")}
          inputMode="numeric"
          autoComplete="postal-code"
          dir="ltr"
          maxLength={10}
          placeholder="1234567890"
          className={`${errorBorder} text-end`}
        />
      </Field>
    </div>
  );
}