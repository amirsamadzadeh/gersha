const INSTALLMENT_COUNT = 4;

export const formatNumber = (value: number) => value.toLocaleString("fa-IR");

export const formatPrice = (price: number) => `${formatNumber(price)} تومان`;

// 4 equal installments, e.g. "۴ قسط ۳۲۰,۰۰۰ ت"
export const formatInstallment = (price: number, count = INSTALLMENT_COUNT) =>
  `${formatNumber(count)} قسط ${formatNumber(Math.round(price / count))} ت`;
