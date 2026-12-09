// mock data, will be replaced by api
export const dashboardPeriod = "شهریور ۱۴۰۵";

export const summary = {
  growthPercent: 16,
  cash: { amount: 92_132_000, orders: 74 },
  installment: { amount: 56_468_000, orders: 42 },
  pendingShipment: 14,
};

// last 6 months, amounts in toman
export const monthlySales = [
  { month: "فروردین", cash: 64_500_000, installment: 38_200_000 },
  { month: "اردیبهشت", cash: 71_300_000, installment: 34_900_000 },
  { month: "خرداد", cash: 58_700_000, installment: 41_600_000 },
  { month: "تیر", cash: 66_900_000, installment: 36_400_000 },
  { month: "مرداد", cash: 62_100_000, installment: 29_800_000 },
  { month: "شهریور", cash: 92_132_000, installment: 56_468_000 },
];

export const topProducts = [
  {
    name: "نیم‌تنه توری آوا",
    cup: "B",
    size: "75",
    sold: 42,
    unitPrice: 1_280_000,
  },
  {
    name: "سوتین بدون درز ژیلا",
    cup: "B",
    size: "80",
    sold: 36,
    unitPrice: 960_000,
  },
  {
    name: "ست توری عروسکی یاس",
    cup: "C",
    size: "75",
    sold: 24,
    unitPrice: 1_640_000,
  },
];
