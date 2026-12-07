export const INSTALLMENT_COUNT = 4;

export const formatNumber = (value: number) => value.toLocaleString("fa-IR");

export const formatPrice = (price: number) => `${formatNumber(price)} تومان`;

export const installmentAmount = (price: number, count = INSTALLMENT_COUNT) =>
  Math.round(price / count);

// e.g. "۴ قسط ۳۲۰,۰۰۰ ت"
export const formatInstallment = (price: number, count = INSTALLMENT_COUNT) =>
  `${formatNumber(count)} قسط ${formatNumber(installmentAmount(price, count))} ت`;

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
