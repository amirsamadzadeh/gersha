"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  CreditCard,
  MessageSquare,
  Save,
  Send,
  Truck,
  Wifi,
} from "lucide-react";
import type {
  AdminSettingsData,
  PaymentGatewayConfig,
  SmsSettings,
} from "@/data/admin-settings";

type TabKey = "general" | "gateways" | "sms";

interface Props {
  initialData: AdminSettingsData;
}

const inputClass =
  "h-10 w-full rounded-md border border-border-subtle bg-surface-canvas px-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change placeholder:text-text-muted focus:border-primary";

const labelClass = "block text-caption text-text-secondary mb-1.5";

export function SettingsTabs({ initialData }: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>("general");
  const [general, setGeneral] = useState(initialData.general);
  const [gateways, setGateways] = useState<PaymentGatewayConfig[]>(
    initialData.gateways,
  );
  const [sms, setSms] = useState<SmsSettings>(initialData.sms);

  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const showFeedback = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      // TODO(backend): PATCH /api/settings with { section: activeTab, data }
      console.log("Saving settings tab:", activeTab, {
        general,
        gateways,
        sms,
      });
      showFeedback("تنظیمات با موفقیت ذخیره شد.");
    } finally {
      setSaving(false);
    }
  };

  const updateGateway = (
    id: PaymentGatewayConfig["id"],
    patch: Partial<PaymentGatewayConfig>,
  ) => {
    setGateways((prev) =>
      prev.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    );
  };

  const handleTestGateway = (gateway: PaymentGatewayConfig) => {
    // TODO(backend): POST /api/settings/gateways/:id/test
    showFeedback(
      gateway.token.trim()
        ? `درخواست تست اتصال برای ${gateway.title} ارسال شد.`
        : `ابتدا توکن / مرچنت کد ${gateway.title} را وارد کنید.`,
    );
  };

  const handleTestSms = () => {
    // TODO(backend): POST /api/settings/sms/test
    showFeedback(
      sms.apiKey.trim()
        ? `پیامک تست به شماره ${general.phone} ارسال شد.`
        : "ابتدا کلید API پنل پیامک را وارد کنید.",
    );
  };

  const tabs: { key: TabKey; label: string; icon: typeof Truck }[] = [
    { key: "general", label: "فرستنده و ارسال", icon: Truck },
    { key: "gateways", label: "درگاه‌های پرداخت", icon: CreditCard },
    { key: "sms", label: "پنل پیامک", icon: MessageSquare },
  ];

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* نوار تب‌ها */}
      <nav
        aria-label="بخش‌های تنظیمات"
        className="flex flex-wrap gap-2 rounded-lg border border-border-subtle bg-surface-card p-2"
      >
        {tabs.map(({ key, label, icon: Icon }) => {
          const active = activeTab === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-md px-4 py-2 text-label-lg transition-colors duration-state-change ${
                active
                  ? "bg-primary text-on-primary"
                  : "text-text-secondary hover:bg-soft-tint hover:text-on-soft-tint"
              }`}
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              {label}
            </button>
          );
        })}
      </nav>

      {/* پیام وضعیت */}
      {feedback && (
        <div
          role="status"
          className="flex items-center gap-2 rounded-lg border border-sage/30 bg-sage/10 px-4 py-3 text-body-md text-sage"
        >
          <CheckCircle2 size={18} strokeWidth={1.75} aria-hidden="true" />
          <span>{feedback}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-4">
        {/* تب ۱: اطلاعات فرستنده (لیبل پستی) و هزینه ارسال */}
        {activeTab === "general" && (
          <div className="space-y-4">
            <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
              <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
                مشخصات فرستنده (نمایش روی لیبل پستی)
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="shopName" className={labelClass}>
                    نام فروشگاه / کارگاه
                  </label>
                  <input
                    id="shopName"
                    type="text"
                    required
                    value={general.shopName}
                    onChange={(e) =>
                      setGeneral({ ...general, shopName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="senderName" className={labelClass}>
                    نام فرستنده
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    required
                    value={general.senderName}
                    onChange={(e) =>
                      setGeneral({ ...general, senderName: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="senderPhone" className={labelClass}>
                    شماره تماس فرستنده
                  </label>
                  <input
                    id="senderPhone"
                    type="tel"
                    dir="ltr"
                    required
                    value={general.phone}
                    onChange={(e) =>
                      setGeneral({ ...general, phone: e.target.value })
                    }
                    className={`${inputClass} text-left tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="senderPostalCode" className={labelClass}>
                    کد پستی فرستنده
                  </label>
                  <input
                    id="senderPostalCode"
                    type="text"
                    dir="ltr"
                    required
                    value={general.postalCode}
                    onChange={(e) =>
                      setGeneral({ ...general, postalCode: e.target.value })
                    }
                    className={`${inputClass} text-left tabular-nums`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="senderAddress" className={labelClass}>
                  نشانی کامل فرستنده
                </label>
                <textarea
                  id="senderAddress"
                  rows={3}
                  required
                  value={general.address}
                  onChange={(e) =>
                    setGeneral({ ...general, address: e.target.value })
                  }
                  className="w-full rounded-md border border-border-subtle bg-surface-canvas p-3.5 text-body-md text-text-primary outline-none transition-colors duration-state-change focus:border-primary"
                />
              </div>
            </section>

            <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
              <h2 className="border-b border-border-subtle pb-3 text-label-lg text-text-primary">
                تعرفه ارسال
              </h2>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="shippingCost" className={labelClass}>
                    هزینه ارسال ثابت (تومان)
                  </label>
                  <input
                    id="shippingCost"
                    type="number"
                    min={0}
                    dir="ltr"
                    value={general.shippingCost}
                    onChange={(e) =>
                      setGeneral({
                        ...general,
                        shippingCost: Number(e.target.value) || 0,
                      })
                    }
                    className={`${inputClass} text-left tabular-nums`}
                  />
                </div>

                <div>
                  <label htmlFor="freeShipping" className={labelClass}>
                    حداقل خرید برای ارسال رایگان (تومان)
                  </label>
                  <input
                    id="freeShipping"
                    type="number"
                    min={0}
                    dir="ltr"
                    value={general.freeShippingThreshold}
                    onChange={(e) =>
                      setGeneral({
                        ...general,
                        freeShippingThreshold: Number(e.target.value) || 0,
                      })
                    }
                    className={`${inputClass} text-left tabular-nums`}
                  />
                </div>
              </div>
            </section>
          </div>
        )}

        {/* تب ۲: درگاه‌های پرداخت */}
        {activeTab === "gateways" && (
          <div className="grid gap-4 md:grid-cols-2">
            {gateways.map((gateway) => (
              <section
                key={gateway.id}
                className="flex flex-col justify-between gap-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-border-subtle pb-3">
                    <div>
                      <h2 className="text-label-lg text-text-primary">
                        {gateway.title}
                      </h2>
                      <p className="text-caption text-text-secondary">
                        {gateway.description}
                      </p>
                    </div>

                    <label className="inline-flex cursor-pointer items-center gap-2 text-caption text-text-primary">
                      <input
                        type="checkbox"
                        checked={gateway.enabled}
                        onChange={(e) =>
                          updateGateway(gateway.id, {
                            enabled: e.target.checked,
                          })
                        }
                        className="size-4 accent-primary"
                      />
                      فعال
                    </label>
                  </div>

                  <div>
                    <label
                      htmlFor={`token-${gateway.id}`}
                      className={labelClass}
                    >
                      Merchant ID / API Token
                    </label>
                    <input
                      id={`token-${gateway.id}`}
                      type="password"
                      dir="ltr"
                      placeholder="توکن دریافتی از درگاه..."
                      value={gateway.token}
                      onChange={(e) =>
                        updateGateway(gateway.id, { token: e.target.value })
                      }
                      className={`${inputClass} text-left`}
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <label className="inline-flex cursor-pointer items-center gap-2 text-caption text-text-secondary">
                    <input
                      type="checkbox"
                      checked={gateway.sandbox}
                      onChange={(e) =>
                        updateGateway(gateway.id, { sandbox: e.target.checked })
                      }
                      className="size-4 accent-primary"
                    />
                    حالت آزمایشی (Sandbox)
                  </label>

                  <button
                    type="button"
                    onClick={() => handleTestGateway(gateway)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border-subtle px-3 py-1.5 text-caption text-text-primary transition-colors hover:border-primary hover:text-primary"
                  >
                    <Wifi size={14} strokeWidth={1.75} aria-hidden="true" />
                    تست اتصال
                  </button>
                </div>
              </section>
            ))}
          </div>
        )}

        {/* تب ۳: پنل پیامک */}
        {activeTab === "sms" && (
          <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-6">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <h2 className="text-label-lg text-text-primary">
                تنظیمات سرویس پیامک
              </h2>
              <label className="inline-flex cursor-pointer items-center gap-2 text-caption text-text-primary">
                <input
                  type="checkbox"
                  checked={sms.enabled}
                  onChange={(e) =>
                    setSms({ ...sms, enabled: e.target.checked })
                  }
                  className="size-4 accent-primary"
                />
                ارسال خودکار فعال باشد
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="smsProvider" className={labelClass}>
                  سرویس‌دهنده پیامک
                </label>
                <select
                  id="smsProvider"
                  value={sms.provider}
                  onChange={(e) =>
                    setSms({
                      ...sms,
                      provider: e.target.value as SmsSettings["provider"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="kavenegar">کاوه‌نگار (Kavenegar)</option>
                  <option value="melipayamak">ملی‌پیامک</option>
                  <option value="farazsms">فراز اس‌ام‌اس</option>
                </select>
              </div>

              <div>
                <label htmlFor="senderLine" className={labelClass}>
                  شماره خط ارسال‌کننده
                </label>
                <input
                  id="senderLine"
                  type="text"
                  dir="ltr"
                  value={sms.senderLine}
                  onChange={(e) =>
                    setSms({ ...sms, senderLine: e.target.value })
                  }
                  className={`${inputClass} text-left tabular-nums`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="smsApiKey" className={labelClass}>
                کلید API (API Key)
              </label>
              <input
                id="smsApiKey"
                type="password"
                dir="ltr"
                placeholder="کلید API پنل پیامک..."
                value={sms.apiKey}
                onChange={(e) => setSms({ ...sms, apiKey: e.target.value })}
                className={`${inputClass} text-left`}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="orderConfirmTpl" className={labelClass}>
                  نام الگو (Pattern) تأیید سفارش
                </label>
                <input
                  id="orderConfirmTpl"
                  type="text"
                  dir="ltr"
                  value={sms.orderConfirmTemplate}
                  onChange={(e) =>
                    setSms({ ...sms, orderConfirmTemplate: e.target.value })
                  }
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label htmlFor="trackingTpl" className={labelClass}>
                  نام الگو (Pattern) ارسال کد پیگیری پستی
                </label>
                <input
                  id="trackingTpl"
                  type="text"
                  dir="ltr"
                  value={sms.trackingCodeTemplate}
                  onChange={(e) =>
                    setSms({ ...sms, trackingCodeTemplate: e.target.value })
                  }
                  className={`${inputClass} text-left`}
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleTestSms}
                className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-primary px-4 text-label-lg text-primary transition-colors duration-state-change hover:bg-soft-tint"
              >
                <Send size={16} strokeWidth={1.75} aria-hidden="true" />
                ارسال پیامک تست به شماره کارگاه
              </button>
            </div>
          </section>
        )}

        {/* دکمه ذخیره نهایی */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-md bg-primary px-6 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover disabled:opacity-60"
          >
            <Save size={18} strokeWidth={1.75} aria-hidden="true" />
            {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
          </button>
        </div>
      </form>
    </div>
  );
}
