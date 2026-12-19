export type TicketStatus = "open" | "answered" | "closed";
export type TicketStatusFilter = "all" | TicketStatus;

export interface TicketMessage {
  id: string;
  sender: "customer" | "admin";
  text: string;
  createdAt: string;
}

export interface AdminTicketItem {
  id: string;
  ticketCode: string; // مثلاً TKT-402
  subject: string;
  customerName: string;
  customerPhone: string;
  orderCode?: string;
  status: TicketStatus;
  updatedAt: string;
  messages: TicketMessage[];
}

export const ticketStatusLabels: Record<TicketStatus, string> = {
  open: "باز (در انتظار پاسخ)",
  answered: "پاسخ داده شده",
  closed: "بسته شده",
};

// موقتاً ماک دیتا؛ بعداً از GET /api/tickets در بک‌اند Express خوانده می‌شود
export async function getAdminTickets(): Promise<AdminTicketItem[]> {
  return [
    {
      id: "tkt-1",
      ticketCode: "TKT-402",
      subject: "سوال درباره راهنمای انتخاب سایز کاپ",
      customerName: "سارا احمدی",
      customerPhone: "09123456789",
      status: "open",
      updatedAt: "۱۴۰۵/۰۶/۱۸ - ۱۵:۱۰",
      messages: [
        {
          id: "m-1",
          sender: "customer",
          text: "سلام، برای کد ۲۰۲۲ اگه دور سینه ۸۰ باشه بهتره کاپ B بردارم یا C؟",
          createdAt: "۱۴۰۵/۰۶/۱۸ - ۱۵:۱۰",
        },
      ],
    },
    {
      id: "tkt-2",
      ticketCode: "TKT-401",
      subject: "پیگیری ارسال سفارش GRS-1041",
      customerName: "نیلوفر کریمی",
      customerPhone: "09351112233",
      orderCode: "GRS-1041",
      status: "answered",
      updatedAt: "۱۴۰۵/۰۶/۱۷ - ۱۸:۳۰",
      messages: [
        {
          id: "m-2",
          sender: "customer",
          text: "سلام، سفارشم دیروز ثبت شده کی تحویل پست می‌شه؟",
          createdAt: "۱۴۰۵/۰۶/۱۷ - ۱۶:۰۵",
        },
        {
          id: "m-3",
          sender: "admin",
          text: "سلام نیلوفر جان، سفارشتون بسته‌بندی شده و فردا صبح تحویل پست می‌شه و کد پیگیری پیامک می‌شه.",
          createdAt: "۱۴۰۵/۰۶/۱۷ - ۱۸:۳۰",
        },
      ],
    },
    {
      id: "tkt-3",
      ticketCode: "TKT-399",
      subject: "تغییر آدرس قبل از ارسال",
      customerName: "مریم حسینی",
      customerPhone: "09198887766",
      orderCode: "GRS-1040",
      status: "closed",
      updatedAt: "۱۴۰۵/۰۶/۱۵ - ۱۱:۲۰",
      messages: [
        {
          id: "m-4",
          sender: "customer",
          text: "لطفاً واحد رو از ۲ به ۴ تغییر بدید.",
          createdAt: "۱۴۰۵/۰۶/۱۵ - ۱۰:۵۰",
        },
        {
          id: "m-5",
          sender: "admin",
          text: "انجام شد، آدرس شما روی فاکتور و لیبل پستی اصلاح شد.",
          createdAt: "۱۴۰۵/۰۶/۱۵ - ۱۱:۲۰",
        },
      ],
    },
  ];
}
