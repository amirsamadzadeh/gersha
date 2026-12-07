// convert persian/arabic digits to english (users often type with mobile keyboard)
export const toEnglishDigits = (value: string) =>
  value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 1776))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));

export const isValidPhone = (phone: string) => /^09\d{9}$/.test(phone);
