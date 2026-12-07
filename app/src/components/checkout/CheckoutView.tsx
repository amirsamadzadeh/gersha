"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { CreditCard, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { AddressFields } from "./AddressFields";
import { CartItems } from "./CartItems";
import { CheckoutCard } from "./CheckoutCard";
import { DiscountCode } from "./DiscountCode";
import { EmptyCart } from "./EmptyCart";
import { OptionCard } from "./OptionCard";
import { OrderSummary } from "./OrderSummary";
import { ShippingMethods } from "./ShippingMethods";
import {
  mockApplyDiscount,
  mockPlaceOrder,
  shippingMethods,
} from "@/data/checkout";
import type {
  AddressErrors,
  AddressValues,
  AppliedDiscount,
  PaymentMethodId,
} from "@/data/checkout";
import { isValidPhone, toEnglishDigits } from "@/lib/digits";
import {
  INSTALLMENT_COUNT,
  formatNumber,
  formatPrice,
  installmentAmount,
} from "@/lib/format";
import { useCart } from "@/lib/use-cart";

const INITIAL_ADDRESS: AddressValues = {
  fullName: "",
  mobile: "",
  province: "",
  city: "",
  address: "",
  postalCode: "",
};

// key order = focus order of the first invalid field
const validate = (values: AddressValues): AddressErrors => {
  const errors: AddressErrors = {};

  if (values.fullName.trim().length < 3)
    errors.fullName = "نام و نام خانوادگی را وارد کنید.";
  if (!isValidPhone(toEnglishDigits(values.mobile.trim())))
    errors.mobile = "شماره موبایل را درست وارد کنید.";
  if (!values.province.trim()) errors.province = "استان را وارد کنید.";
  if (!values.city.trim()) errors.city = "شهر را وارد کنید.";
  if (values.address.trim().length < 10)
    errors.address = "آدرس را کامل وارد کنید.";
  if (!/^\d{10}$/.test(toEnglishDigits(values.postalCode.trim())))
    errors.postalCode = "کد پستی باید ۱۰ رقم باشد.";

  return errors;
};

function CheckoutSkeleton() {
  return (
    <div aria-busy="true" className="container-page py-6 lg:py-8">
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        <div className="h-72 animate-pulse rounded-lg bg-surface-muted lg:col-span-7" />
        <div className="h-72 animate-pulse rounded-lg bg-surface-muted lg:col-span-5" />
      </div>
    </div>
  );
}

export function CheckoutView() {
  const { items, count, subtotal, ready } = useCart();

  const [address, setAddress] = useState<AddressValues>(INITIAL_ADDRESS);
  const [errors, setErrors] = useState<AddressErrors>({});
  const [shippingId, setShippingId] = useState<string>(shippingMethods[0].id);
  const [paymentId, setPaymentId] = useState<PaymentMethodId>("snapppay");
  const [discount, setDiscount] = useState<AppliedDiscount | null>(null);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // the cart lives in localStorage, so wait for the client before deciding
  if (!ready) return <CheckoutSkeleton />;
  if (items.length === 0) return <EmptyCart />;

  const shipping =
    shippingMethods.find((method) => method.id === shippingId) ??
    shippingMethods[0];
  const discountAmount = discount
    ? Math.round((subtotal * discount.percent) / 100)
    : 0;
  const total = subtotal - discountAmount + shipping.price;

  const setField = (name: keyof AddressValues, value: string) => {
    setAddress((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleApplyDiscount = async (code: string) => {
    const result = await mockApplyDiscount(code);
    setDiscount(result);
    toast.success("کد تخفیف اعمال شد");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const nextErrors = validate(address);
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    // TODO(auth): if the user is not logged in -> router.push("/login?redirect=/cart")

    setSubmitting(true);
    try {
      await mockPlaceOrder({
        items: items.map(({ productId, colorId, size, qty }) => ({
          productId,
          colorId,
          size,
          qty,
        })),
        address: {
          ...address,
          mobile: toEnglishDigits(address.mobile.trim()),
          postalCode: toEnglishDigits(address.postalCode.trim()),
        },
        shippingId,
        paymentId,
        discountCode: discount?.code ?? null,
      });

      toast.success("در حال انتقال به درگاه پرداخت…");
      // real flow: the api returns the gateway url -> window.location.assign(url)
      // the cart is cleared on the payment success page, not here
    } catch {
      toast.error("ثبت سفارش انجام نشد، دوباره تلاش کنید");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="container-page py-5 pb-28 lg:py-8 lg:pb-10"
    >
      <h1 className="sr-only lg:not-sr-only lg:mb-6 lg:text-headline-md lg:text-text-primary">
        سبد خرید و تسویه‌حساب
      </h1>

      {/*
        mobile: one column, sections follow the order-* classes
        desktop: two columns (the wrappers stop being display: contents)
      */}
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        {/* main column */}
        <div className="contents lg:col-span-7 lg:flex lg:flex-col lg:gap-4">
          <CheckoutCard
            className="order-1"
            title={`اقلام سفارش (${formatNumber(count)} کالا)`}
          >
            <CartItems items={items} />
          </CheckoutCard>

          <CheckoutCard className="order-3" title="اطلاعات گیرنده و آدرس ارسال">
            <AddressFields
              values={address}
              errors={errors}
              onChange={setField}
            />
            <ShippingMethods value={shippingId} onChange={setShippingId} />
          </CheckoutCard>
        </div>

        {/* side column */}
        <div className="contents lg:sticky lg:top-6 lg:col-span-5 lg:flex lg:flex-col lg:gap-4">
          <CheckoutCard className="order-2" title="کد تخفیف">
            <DiscountCode
              applied={discount?.code ?? null}
              onApply={handleApplyDiscount}
              onRemove={() => setDiscount(null)}
            />
          </CheckoutCard>

          <CheckoutCard className="order-4" title="انتخاب روش پرداخت">
            <div className="space-y-3">
              <OptionCard
                name="payment"
                value="online"
                checked={paymentId === "online"}
                onChange={() => setPaymentId("online")}
                title="پرداخت آنلاین نقدی (درگاه بانکی)"
                description="کلیه کارت‌های عضو شتاب"
              />
              <OptionCard
                name="payment"
                value="snapppay"
                tone="snapppay"
                checked={paymentId === "snapppay"}
                onChange={() => setPaymentId("snapppay")}
                title={`پرداخت در ${formatNumber(INSTALLMENT_COUNT)} قسط بدون سود (اسنپ‌پی)`}
                description={`قسط اول امروز: ${formatPrice(installmentAmount(total))}`}
                trailing={
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-snapppay text-on-snapppay">
                    <CreditCard size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                }
              />
            </div>
          </CheckoutCard>

          <div className="order-5 space-y-4">
            <div className="flex items-start gap-3 rounded-lg border border-primary/20 bg-soft-tint p-3.5">
              <ShieldCheck
                size={20}
                strokeWidth={1.75}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-primary"
              />
              <p className="text-caption text-text-secondary">
                ارسال در بسته‌بندی کاملاً محرمانه و بدون درج نام محصول روی جعبه
                انجام می‌شود.
              </p>
            </div>

            <OrderSummary
              itemCount={count}
              subtotal={subtotal}
              discount={discountAmount}
              shipping={shipping.price}
              total={total}
              action={
                <div className="hidden lg:block">
                  <Button type="submit" className="h-12" loading={submitting}>
                    پرداخت و ثبت نهایی
                  </Button>
                </div>
              }
            />
          </div>
        </div>
      </div>

      {/* sticky pay bar (mobile) */}
      <div className="fixed inset-x-0 bottom-0 z-20 flex items-center gap-3 border-t border-border-subtle bg-surface-card p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(35,22,32,0.06)] lg:hidden">
        <div className="shrink-0">
          <p className="text-caption text-text-muted">قابل پرداخت</p>
          <p className="text-price text-text-primary tabular-nums">
            {formatPrice(total)}
          </p>
        </div>
        <div className="min-w-0 flex-1">
          <Button type="submit" className="h-12" loading={submitting}>
            پرداخت و ثبت نهایی
          </Button>
        </div>
      </div>
    </form>
  );
}