export interface PaymentGatewayConfig {
  id: "zarinpal" | "zibal" | "snapppay" | "torobpay";
  title: string;
  description: string;
  enabled: boolean;
  sandbox: boolean;
  token: string; // Merchant ID یا API Token
}

export interface SmsSettings {
  enabled: boolean;
  provider: "kavenegar" | "melipayamak" | "farazsms";
  apiKey: string;
  senderLine: string;
  orderConfirmTemplate: string;
  trackingCodeTemplate: string;
}

export interface GeneralShippingSettings {
  shopName: string;
  senderName: string;
  phone: string;
  address: string;
  postalCode: string;
  shippingCost: number;
  freeShippingThreshold: number;
}

export interface AdminSettingsData {
  general: GeneralShippingSettings;
  gateways: PaymentGatewayConfig[];
  sms: SmsSettings;
}

// موقتاً ماک دیتا؛ بعداً از GET /api/settings در بک‌اند Express خوانده می‌شود
export async function getAdminSettings(): Promise<AdminSettingsData> {
  return {
    general: {
      shopName: "کارگاه گرشا",
      senderName: "امیر ...",
      phone: "09120000000",
      address: "تهران، خیابان ولیعصر، کوچه فلان، پلاک ۱۲، واحد ۳",
      postalCode: "1415512345",
      shippingCost: 65000,
      freeShippingThreshold: 1500000,
    },
    gateways: [
      {
        id: "zarinpal",
        title: "زرین‌پال",
        description: "درگاه پرداخت نقدی شتابی",
        enabled: true,
        sandbox: false,
        token: "",
      },
      {
        id: "zibal",
        title: "زیبال",
        description: "درگاه پرداخت نقدی شتابی",
        enabled: false,
        sandbox: true,
        token: "",
      },
      {
        id: "snapppay",
        title: "اسنپ‌پی",
        description: "پرداخت قسطی در ۴ قسط بدون سود",
        enabled: true,
        sandbox: false,
        token: "",
      },
      {
        id: "torobpay",
        title: "ترب‌پی",
        description: "پرداخت اعتباری و قسطی",
        enabled: false,
        sandbox: true,
        token: "",
      },
    ],
    sms: {
      enabled: true,
      provider: "kavenegar",
      apiKey: "",
      senderLine: "2000500666",
      orderConfirmTemplate: "order-confirm",
      trackingCodeTemplate: "order-tracking",
    },
  };
}
