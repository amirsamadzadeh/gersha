export type OrderStatus = "pending" | "preparing" | "shipped" | "cancelled";
export type OrderStatusFilter = "all" | OrderStatus;

export interface OrderItem {
  id: string;
  productCode: string; // مثلاً 2022
  colorName: string;
  colorHex: string;
  size: string;
  cup?: string;
  quantity: number;
  unitPrice: number;
}

export interface AdminOrder {
  id: string;
  orderCode: string; // مثلاً GRS-1042
  createdAt: string;
  status: OrderStatus;
  paymentMethod: "cash" | "snapppay";
  totalAmount: number;
  trackingCode?: string;
  customer: {
    fullName: string;
    phone: string;
    province: string;
    city: string;
    address: string;
    postalCode: string;
  };
  items: OrderItem[];
}

export interface SenderInfo {
  shopName: string;
  senderName: string;
  phone: string;
  address: string;
  postalCode: string;
}

export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "ثبت شده",
  preparing: "در حال آماده‌سازی",
  shipped: "ارسال شده",
  cancelled: "لغو شده",
};

export const orderStatusFilters: { key: OrderStatusFilter; title: string }[] = [
  { key: "all", title: "همه" },
  { key: "pending", title: "ثبت شده" },
  { key: "preparing", title: "در حال آماده‌سازی" },
  { key: "shipped", title: "ارسال شده" },
  { key: "cancelled", title: "لغو شده" },
];

export function isOrderStatusFilter(
  value?: string,
): value is OrderStatusFilter {
  return (
    value === "all" ||
    value === "pending" ||
    value === "preparing" ||
    value === "shipped" ||
    value === "cancelled"
  );
}

// موقتاً ماک دیتا؛ بعداً از تنظیمات کارگاه در بک‌اند Express خوانده می‌شود
export async function getSenderInfo(): Promise<SenderInfo> {
  return {
    shopName: "کارگاه گرشا",
    senderName: "امیر ...",
    phone: "09120000000",
    address: "تهران، خیابان ولیعصر، کوچه فلان، پلاک ۱۲، واحد ۳",
    postalCode: "1415512345",
  };
}

const MOCK_ORDERS: AdminOrder[] = [
  {
    id: "1",
    orderCode: "GRS-1042",
    createdAt: "۱۴۰۵/۰۶/۱۸ - ۱۴:۲۰",
    status: "pending",
    paymentMethod: "snapppay",
    totalAmount: 1450000,
    customer: {
      fullName: "سارا احمدی",
      phone: "09123456789",
      province: "تهران",
      city: "تهران",
      address: "سعادت‌آباد، بلوار دریا، خیابان صراف‌های جنوبی، پلاک ۲۴، واحد ۶",
      postalCode: "1998845123",
    },
    items: [
      {
        id: "i-1",
        productCode: "2022",
        colorName: "مشکی",
        colorHex: "#1F1F1F",
        size: "75",
        cup: "B",
        quantity: 1,
        unitPrice: 780000,
      },
      {
        id: "i-2",
        productCode: "2045",
        colorName: "کالباسی",
        colorHex: "#D8A7A7",
        size: "75",
        cup: "B",
        quantity: 1,
        unitPrice: 670000,
      },
    ],
  },
  {
    id: "2",
    orderCode: "GRS-1041",
    createdAt: "۱۴۰۵/۰۶/۱۷ - ۱۰:۰۵",
    status: "preparing",
    paymentMethod: "cash",
    totalAmount: 920000,
    customer: {
      fullName: "نیلوفر کریمی",
      phone: "09351112233",
      province: "اصفهان",
      city: "اصفهان",
      address: "خیابان نظر میانی، کوچه ۱۲، پلاک ۸",
      postalCode: "8173912345",
    },
    items: [
      {
        id: "i-3",
        productCode: "2018",
        colorName: "زرشکی",
        colorHex: "#7A1C4B",
        size: "80",
        cup: "C",
        quantity: 1,
        unitPrice: 920000,
      },
    ],
  },
  {
    id: "3",
    orderCode: "GRS-1040",
    createdAt: "۱۴۰۵/۰۶/۱۶ - ۱۹:۴۰",
    status: "shipped",
    paymentMethod: "cash",
    totalAmount: 1560000,
    trackingCode: "98456123000145879652",
    customer: {
      fullName: "مریم حسینی",
      phone: "09198887766",
      province: "فارس",
      city: "شیراز",
      address: "بلوار معالی‌آباد، کوچه پزشکان، ساختمان پارس، واحد ۴",
      postalCode: "7187754321",
    },
    items: [
      {
        id: "i-4",
        productCode: "2022",
        colorName: "کرمی",
        colorHex: "#EFE6DD",
        size: "85",
        cup: "C",
        quantity: 2,
        unitPrice: 780000,
      },
    ],
  },
];

const PAGE_SIZE = 10;

export async function getAdminOrders({
  q = "",
  status = "all",
  page = 1,
}: {
  q?: string;
  status?: OrderStatusFilter;
  page?: number;
}) {
  const query = q.trim().toLowerCase();

  // جستجو روی کد سفارش، نام مشتری، شماره تماس و کد پیگیری
  const searched = query
    ? MOCK_ORDERS.filter(
        (order) =>
          order.orderCode.toLowerCase().includes(query) ||
          order.customer.fullName.toLowerCase().includes(query) ||
          order.customer.phone.includes(query) ||
          (order.trackingCode?.toLowerCase().includes(query) ?? false),
      )
    : MOCK_ORDERS;

  const counts: Record<OrderStatusFilter, number> = {
    all: searched.length,
    pending: searched.filter((o) => o.status === "pending").length,
    preparing: searched.filter((o) => o.status === "preparing").length,
    shipped: searched.filter((o) => o.status === "shipped").length,
    cancelled: searched.filter((o) => o.status === "cancelled").length,
  };

  const filtered =
    status === "all"
      ? searched
      : searched.filter((order) => order.status === status);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const items = filtered.slice(start, start + PAGE_SIZE);

  return {
    items,
    counts,
    page: currentPage,
    totalPages,
  };
}

export async function getAdminOrderById(
  id: string,
): Promise<AdminOrder | null> {
  return MOCK_ORDERS.find((o) => o.id === id) ?? null;
}
