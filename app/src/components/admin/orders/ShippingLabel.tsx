import type { AdminOrder, SenderInfo } from "@/data/admin-orders";

interface Props {
  order: AdminOrder;
  sender: SenderInfo;
}

export function ShippingLabel({ order, sender }: Props) {
  return (
    <div className="hidden print:block text-black bg-white p-6">
      <div className="mx-auto max-w-xl rounded-lg border-2 border-black p-5 space-y-5">
        {/* هدر لیبل */}
        <div className="flex items-center justify-between border-b-2 border-black pb-3">
          <div>
            <p className="text-lg font-bold">{sender.shopName}</p>
            <p className="text-xs">بسته‌بندی محرمانه</p>
          </div>
          <div className="text-left">
            <p className="text-xs">کد سفارش</p>
            <p className="text-base font-bold tabular-nums" dir="ltr">
              {order.orderCode}
            </p>
          </div>
        </div>

        {/* اطلاعات فرستنده */}
        <div className="space-y-1.5 border-b border-dashed border-black pb-4">
          <p className="text-sm font-bold">فرستنده:</p>
          <p className="text-sm">
            نام: {sender.senderName} ({sender.shopName})
          </p>
          <p className="text-sm">نشانی: {sender.address}</p>
          <div className="flex flex-wrap gap-6 text-sm tabular-nums">
            <span>کد پستی: {sender.postalCode}</span>
            <span>تلفن: {sender.phone}</span>
          </div>
        </div>

        {/* اطلاعات گیرنده */}
        <div className="space-y-1.5">
          <p className="text-base font-bold">گیرنده:</p>
          <p className="text-base font-semibold">{order.customer.fullName}</p>
          <p className="text-sm">
            نشانی: {order.customer.province}، {order.customer.city}،{" "}
            {order.customer.address}
          </p>
          <div className="flex flex-wrap gap-6 pt-1 text-sm font-semibold tabular-nums">
            <span>کد پستی: {order.customer.postalCode}</span>
            <span>تلفن: {order.customer.phone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
