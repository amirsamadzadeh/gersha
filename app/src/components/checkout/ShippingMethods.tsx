import { OptionCard } from "./OptionCard";
import { shippingMethods } from "@/data/checkout";
import { formatPrice } from "@/lib/format";

type ShippingMethodsProps = {
  value: string;
  onChange: (id: string) => void;
};

export function ShippingMethods({ value, onChange }: ShippingMethodsProps) {
  return (
    <fieldset>
      <legend className="mb-3 text-label-lg text-text-primary">روش ارسال</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {shippingMethods.map((method) => (
          <OptionCard
            key={method.id}
            name="shipping"
            value={method.id}
            checked={value === method.id}
            onChange={onChange}
            title={method.title}
            description={method.eta}
            trailing={
              <span className="shrink-0 text-label-lg text-text-primary tabular-nums">
                {method.price === 0 ? "رایگان" : formatPrice(method.price)}
              </span>
            }
          />
        ))}
      </div>
    </fieldset>
  );
}