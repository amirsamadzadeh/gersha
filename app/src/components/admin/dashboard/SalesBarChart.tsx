"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatNumber } from "@/lib/format";
import { chartColors } from "./chart-colors";
import { ChartTooltip } from "./ChartTooltip";

export type MonthlySales = {
  month: string;
  cash: number;
  installment: number;
};

const tick = { fill: chartColors.axis, fontSize: 12 };

export function SalesBarChart({ data }: { data: MonthlySales[] }) {
  return (
    // the chart itself is ltr, the x axis is reversed so the first month is on the right
    <div
      dir="ltr"
      role="img"
      aria-label="نمودار میله‌ای مقایسه فروش نقدی و اسنپ‌پی در ۶ ماه اخیر"
      className="h-64 w-full lg:h-72"
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={4} margin={{ top: 8, right: 0, left: 0 }}>
          <CartesianGrid
            vertical={false}
            stroke={chartColors.grid}
            strokeDasharray="4 4"
          />
          <XAxis
            dataKey="month"
            reversed
            tickLine={false}
            axisLine={false}
            tick={tick}
          />
          <YAxis
            orientation="right"
            width={34}
            tickLine={false}
            axisLine={false}
            tick={tick}
            tickFormatter={(value: number) => formatNumber(value / 1_000_000)}
          />
          <Tooltip
            cursor={{ fill: chartColors.cursor }}
            content={<ChartTooltip />}
          />
          <Bar
            dataKey="cash"
            name="نقدی"
            fill={chartColors.cash}
            radius={[4, 4, 0, 0]}
            maxBarSize={22}
          />
          <Bar
            dataKey="installment"
            name="اسنپ‌پی"
            fill={chartColors.installment}
            radius={[4, 4, 0, 0]}
            maxBarSize={22}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}