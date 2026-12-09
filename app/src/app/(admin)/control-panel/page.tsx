import type { Metadata } from "next";
import Link from "next/link";
import { Banknote, CreditCard, PackageCheck, Wallet } from "lucide-react";
import { ChartCard, ChartLegend } from "@/components/admin/dashboard/ChartCard";
import { chartColors } from "@/components/admin/dashboard/chart-colors";
import { PaymentDonut } from "@/components/admin/dashboard/PaymentDonut";
import { SalesBarChart } from "@/components/admin/dashboard/SalesBarChart";
import { StatCard } from "@/components/admin/dashboard/StatCard";
import { TopProductsTable } from "@/components/admin/dashboard/TopProductsTable";
import {
  dashboardPeriod,
  monthlySales,
  summary,
  topProducts,
} from "@/data/admin-dashboard";
import { formatNumber } from "@/lib/format";

export const metadata: Metadata = {
  title: "داشبورد مالی",
};

export default function AdminDashboardPage() {
  const { cash, installment, pendingShipment, growthPercent } = summary;

  // the total is always the sum of the two payment methods
  const total = cash.amount + installment.amount;
  const installmentShare = Math.round((installment.amount / total) * 100);
  const cashShare = 100 - installmentShare;

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* title */}
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h1 className="text-headline-md text-text-primary">
            داشبورد مالی کارگاه
          </h1>
          <p className="text-body-md text-text-secondary">
            گزارش فروش ماهانه و وضعیت سفارش‌های در انتظار ارسال
          </p>
        </div>
        <span className="rounded-full border border-border-subtle bg-surface-card px-4 py-1.5 text-label-lg text-text-secondary">
          {dashboardPeriod}
        </span>
      </header>

      {/* stats */}
      <section
        aria-label="خلاصه فروش"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
      >
        <StatCard
          className="col-span-2 lg:col-span-1"
          title="فروش کل ماه"
          icon={Wallet}
          value={formatNumber(total)}
          unit="تومان"
          note={`رشد ${formatNumber(growthPercent)}٪ نسبت به ماه گذشته`}
        />
        <StatCard
          title="فروش نقدی (درگاه بانکی)"
          icon={Banknote}
          value={formatNumber(cash.amount)}
          unit="تومان"
          note={`${formatNumber(cash.orders)} سفارش`}
        />
        <StatCard
          tone="snapppay"
          title="فروش قسطی (اسنپ‌پی)"
          icon={CreditCard}
          badge={`${formatNumber(installmentShare)}٪`}
          value={formatNumber(installment.amount)}
          unit="تومان"
          note={`${formatNumber(installment.orders)} سفارش · ۴ قسط`}
        />
        <StatCard
          className="col-span-2 lg:col-span-1"
          title="سفارش‌های در انتظار ارسال"
          icon={PackageCheck}
          value={`${formatNumber(pendingShipment)} سفارش`}
          note="آماده بسته‌بندی محرمانه"
          action={
            <Link
              href="/control-panel/orders"
              className="inline-flex rounded-md bg-primary px-4 py-2 text-label-lg text-on-primary transition-colors duration-state-change hover:bg-primary-hover"
            >
              مشاهده
            </Link>
          }
        />
      </section>

      {/* charts */}
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        <ChartCard
          className="lg:col-span-8"
          title="مقایسه فروش نقدی و اسنپ‌پی (۶ ماه اخیر)"
          legend={
            <ChartLegend
              items={[
                { label: "نقدی", color: chartColors.cash },
                { label: "اسنپ‌پی", color: chartColors.installment },
              ]}
            />
          }
        >
          <SalesBarChart data={monthlySales} />
        </ChartCard>

        <ChartCard className="lg:col-span-4" title="سهم روش‌های پرداخت">
          <PaymentDonut
            data={[
              {
                name: "درگاه بانکی (نقدی)",
                value: cash.amount,
                fill: chartColors.cash,
              },
              {
                name: "اسنپ‌پی (۴ قسط)",
                value: installment.amount,
                fill: chartColors.installment,
              },
            ]}
          />
          <ChartLegend
            stacked
            items={[
              {
                label: "درگاه بانکی (نقدی)",
                color: chartColors.cash,
                value: `${formatNumber(cashShare)}٪`,
              },
              {
                label: "اسنپ‌پی (۴ قسط)",
                color: chartColors.installment,
                value: `${formatNumber(installmentShare)}٪`,
              },
            ]}
          />
        </ChartCard>
      </div>

      <TopProductsTable products={topProducts} />
    </div>
  );
}