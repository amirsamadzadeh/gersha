"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { BsCart2 } from "react-icons/bs";
import { IoClose } from "react-icons/io5";
import { IoIosArrowBack } from "react-icons/io";

type CartItem = {
  name: string;
  id: string;
  price: number;
  image: string;
  quantity: number;
};

// mock data (set to [] to see the empty state)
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
  {
    id: "4",
    name: "سوتین ابریشمی ماهور",
    price: 1120000,
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA5HDZSVeDnlqQCkq2jXoFf1qzY7NSh6XcB9wQ3BRxBgG_kDa51FQvV7CjsHfV4PkK1371gz5-jW08j89qr3zn34iL02KENQg4Yp3A8dv-eo6Of6IJ4bqOlkhd4M2b9Rib-k2vHTPlpDCswgP70rXa8Lz1L0obhUHjzbZqCMOOr9Du3JErM9finruroMWgk5g7EuvKN8gFhSr7s9lZDf38ths8httynhgS38oeZrR4t2wH3ihw1c_Igr3kw",
  },
];

export function CartSlider() {
  const [open, setOpen] = useState<boolean>(false);

  const products: CartItem[] = mockProducts;

  const count: number = products.reduce((sum, p) => sum + p.quantity, 0);
  const total: number = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0,
  );

  const close = () => setOpen(false);

  // lock page scroll and close with escape
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      {/* cart icon */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="سبد خرید"
        className="relative flex items-center justify-center p-2.5 w-10 h-10 rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
      >
        <BsCart2 size={20} />

        <span className="absolute text-center w-fit -top-2 -right-1 translate-x-1/2 bg-primary rounded-sm text-gray-200 py-1 px-2 text-[8px]">
          {count.toLocaleString("fa-IR")}
        </span>
      </button>

      {/* slider */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-50 transition-[visibility] duration-300 ${open ? "visible" : "invisible"}`}
      >
        {/* overlay */}
        <div
          onClick={close}
          className={`absolute inset-0 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />

        {/* panel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="سبد خرید"
          dir="rtl"
          className={`absolute inset-y-0 left-0 flex w-full max-w-sm flex-col bg-surface-card shadow-xl transition-transform duration-300 ease-out ${open ? "translate-x-0" : "-translate-x-full"}`}
        >
          {/* header */}
          <div className="flex items-center justify-between border-b border-border-subtle p-4">
            <div className="flex items-center gap-2">
              <h2 className="text-headline-sm font-headline text-text-primary">
                سبد خرید
              </h2>
              {count > 0 ? (
                <span className="text-caption font-caption text-text-secondary">
                  ({count.toLocaleString("fa-IR")} کالا)
                </span>
              ) : null}
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="بستن"
              className="w-9 h-9 flex items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
            >
              <IoClose size={22} />
            </button>
          </div>

          {count > 0 ? (
            <>
              {/* items */}
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="grid grid-cols-[64px_1fr_auto] items-center gap-3 border-b border-border-subtle pb-4 last:border-b-0 last:pb-0"
                  >
                    <Link href={`/products/${product.id}`} onClick={close}>
                      <Image
                        alt={product.name}
                        src={product.image}
                        width={64}
                        height={64}
                        className="h-16 w-16 rounded-md object-cover"
                      />
                    </Link>

                    <div className="min-w-0">
                      <p className="truncate text-label-lg font-label text-text-primary">
                        {product.name}
                      </p>
                      <p className="mt-1 text-caption font-caption text-text-secondary">
                        عدد {product.quantity.toLocaleString("fa-IR")}
                      </p>
                    </div>

                    <span className="whitespace-nowrap text-label-lg font-label text-text-primary tabular-nums">
                      {product.price.toLocaleString("fa-IR")}
                      <span className="mr-1 text-caption font-caption text-text-secondary">
                        تومان
                      </span>
                    </span>
                  </div>
                ))}
              </div>

              {/* total and continue button */}
              <div className="space-y-3 border-t border-border-subtle p-4">
                <div className="flex items-center justify-between">
                  <span className="text-label-lg font-label text-text-secondary">
                    جمع کل
                  </span>
                  <span className="text-price font-price text-text-primary tabular-nums">
                    {total.toLocaleString("fa-IR")} تومان
                  </span>
                </div>

                <Link
                  href="/cart"
                  onClick={close}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-primary py-3 text-on-primary text-label-lg font-label hover:bg-primary-hover transition-colors duration-state-change"
                >
                  ادامه خرید
                  <IoIosArrowBack />
                </Link>
              </div>
            </>
          ) : (
            /* empty state */
            <div className="flex flex-1 flex-col items-center justify-center gap-5 p-8 text-center">
              <span className="flex size-24 items-center justify-center rounded-full bg-soft-tint text-primary">
                <BsCart2 size={40} />
              </span>

              <div className="space-y-1">
                <h3 className="text-headline-sm font-headline text-text-primary">
                  سبد خرید خالی است
                </h3>
                <p className="text-body-md font-body text-text-secondary">
                  هنوز محصولی به سبد خرید اضافه نکرده‌اید.
                </p>
              </div>

              <Link
                href="/products"
                onClick={close}
                className="rounded-md border border-primary px-6 py-3 text-primary text-label-lg font-label hover:bg-soft-tint transition-colors duration-state-change"
              >
                مشاهده محصولات
              </Link>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}