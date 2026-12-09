"use client";

import { Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { ChartTooltip } from "./ChartTooltip";

export type PaymentShare = {
  name: string;
  value: number;
  fill: string;
};

export function PaymentDonut({ data }: { data: PaymentShare[] }) {
  return (
    <div
      role="img"
      aria-label="نمودار دونات سهم روش‌های پرداخت"
      className="mx-auto h-48 w-48"
    >
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius="62%"
            outerRadius="100%"
            paddingAngle={2}
            stroke="none"
            startAngle={90}
            endAngle={-270}
          />
          <Tooltip content={<ChartTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}