export type ShippingMethod = {
  id: string;
  title: string;
  eta: string;
  price: number; // toman, 0 = free
};

export type PaymentMethodId = "online" | "snapppay";

export type AddressValues = {
  fullName: string;
  mobile: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
};

export type AddressErrors = Partial<Record<keyof AddressValues, string>>;

export type AppliedDiscount = {
  code: string;
  percent: number;
};

// send ids and quantities only, the server must calculate prices itself
export type OrderPayload = {
  items: { productId: string; colorId: string; size: string; qty: number }[];
  address: AddressValues;
  shippingId: string;
  paymentId: PaymentMethodId;
  discountCode: string | null;
};

// mock data, will be replaced by api
export const shippingMethods: ShippingMethod[] = [
  { id: "pishtaz", title: "پست پیشتاز", eta: "۲ تا ۴ روز کاری", price: 0 },
  { id: "tipax", title: "تیپاکس", eta: "۱ تا ۲ روز کاری", price: 78000 },
];

// mock apis (replace with real endpoints later)
export const mockApplyDiscount = (code: string) =>
  new Promise<AppliedDiscount>((resolve, reject) =>
    setTimeout(() => {
      if (code.toUpperCase() === "GERSHA10")
        resolve({ code: "GERSHA10", percent: 10 });
      else reject(new Error("کد تخفیف معتبر نیست"));
    }, 600),
  );

export const mockPlaceOrder = (payload: OrderPayload) =>
  new Promise<void>((resolve) => setTimeout(resolve, 900));
