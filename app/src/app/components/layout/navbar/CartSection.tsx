"use client";

import { BsCart2 } from "react-icons/bs";
import Image from "next/image";
import Link from "next/link";
import { IoIosArrowBack } from "react-icons/io";

type CartItem = {
  name: string;
  id: string;
  price: number;
  image: string;
  quantity: number;
};

// mock data (replace with cart store later)
const mockProducts: CartItem[] = [
  {
    id: "1",
    name: "نیم‌تنه توری آوا",
    price: 1280000,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBCg-KnyF4RPTu_ny98FwwyMkE31Nz5Zn05I3stV0t4BSIypmO9CIK1crdVhAHr5lzovZq1oloiMS-69PhDwCpZHCjM7dEHlfPaT42n79KsSOl9LLfJ-VMG2f1kUPrrX-i1YNeo8NYPA8qtzvvsJG-qPcQzEiJpjseEu8UO6NkpWG_jsGxAcZGbaL1kFnViIRrhyaePzplrAzfp6puQ8QPFHwWw2Fyi7vJvH-RbrgE1w5J-zBUxBQF0fIr_oQ",
  },
  {
    id: "2",
    name: "سوتین بدون درز ژیلا",
    price: 960000,
    quantity: 2,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD1UcHuPF5lf5RuCWvo2_I4DGLDeFAwVM370KYZDhxetvg3vwTHeuiE84MXJFD7cFuMWs5HmcQYi19wHJpaWH-CnnbpjziusUnpv3z1I56MMHes7_BI-ap8c2ALDLuN-j679MeMH8yPzaD63nqBfz5J1-F1Pzl8_U1NL5nDvoYf04VVHlGeV_V-pazoG591-jX_L2TNdGWeNSJEXTxP9CkAZASusyDnzTwd3-Kip1jtyDz2AMQUJHFSK12Q",
  },
  {
    id: "3",
    name: "ست توری عروسکی یاس",
    price: 1640000,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC9keYyvVn61DwSkLO8spQu_tVDHvAkRCuVIB-wyDB11APRvSNRF7n-R_2REa2tGHTfmqJxgbfYANHUCABToMFIB2MVWYqZnzzNjZADpyYBetVU1gMqtM-QACMyAhXkZXeGZ3mWKEKbfIPnH5pvRUAiuWBtsXol6ATmo02LYHxGHqqcldOFwmtiexpXQbS3r711ym3cN8fEmFpV7H5r5ykVKuMTv7A9rpaA1Ny4wu3q4HB428ZpPlYcRA",
  },
];

const CartSection = () => {
  const products: CartItem[] = mockProducts;

  const count: number = products.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <div className="relative group">
      {/* cart button */}
      <div className="relative flex items-center justify-center p-2.5 w-10 h-10  rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer">
        <BsCart2 size={20} fontWeight={700} />

        <span className="absolute text-center w-fit -top-2 -right-1 translate-x-1/2  bg-primary rounded-sm text-gray-200 py-1 px-2 text-[8px]">
          {count.toLocaleString("fa-IR")}
        </span>
      </div>

      {/* dropdown */}
      <div
        dir="rtl"
        className="absolute left-0 top-full z-50 hidden w-80 flex-col gap-2 rounded-lg border border-gray-100 bg-white p-3 text-right shadow-lg group-hover:flex"
      >
        {count > 0 ? (
          products.map((product) => (
            <div
              key={product.id}
              className="grid grid-cols-[56px_1fr_auto] items-center gap-3 border-b border-gray-100 pb-2 last:border-b-0 last:pb-0"
            >
              <Link href={`/products/${product.id}`}>
                <Image
                  alt="product"
                  src={product.image}
                  width={56}
                  height={56}
                  className="h-14 w-14 rounded-md object-cover"
                />
              </Link>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">
                  {product.name}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  عدد {product.quantity.toLocaleString("fa-IR")}
                </p>
              </div>

              <span className="whitespace-nowrap text-sm font-bold text-gray-900">
                {product.price.toLocaleString("fa-IR")}
                <span className="mr-1 text-xs font-normal text-gray-500">
                  تومان
                </span>
              </span>
            </div>
          ))
        ) : (
          <div className="p-3 text-center text-sm text-gray-500">
            سبد خرید خالی است
          </div>
        )}
        {count > 0 ? (
          <Link
            href="/cart"
            className="flex gap-2 text-white text-md bg-primary opacity-95 items-center justify-center rounded-md py-2.5 hover:opacity-100"
          >
            تکمیل خرید
            <IoIosArrowBack />
          </Link>
        ) : null}
      </div>
    </div>
  );
};

export default CartSection;
