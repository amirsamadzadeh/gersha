"use client";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

type Product = {
  name: string;
  badge: string;
  price: string;
  installment: string;
  img: string;
};

const products: Product[] = [
  {
    name: "نیم‌تنه توری آوا",
    badge: "کاپ B • فنردار",
    price: "۱,۲۸۰,۰۰۰ تومان",
    installment: "۴ قسط ۳۲۰,۰۰۰ ت",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBCg-KnyF4RPTu_ny98FwwyMkE31Nz5Zn05I3stV0t4BSIypmO9CIK1crdVhAHr5lzovZq1oloiMS-69PhDwCpZHCjM7dEHlfPaT42n79KsSOl9LLfJ-VMG2f1kUPrrX-i1YNeo8NYPA8qtzvvsJG-qPcQzEiJpjseEu8UO6NkpWG_jsGxAcZGbaL1kFnViIRrhyaePzplrAzfp6puQ8QPFHwWw2Fyi7vJvH-RbrgE1w5J-zBUxBQF0fIr_oQ",
  },
  {
    name: "سوتین بدون درز ژیلا",
    badge: "کاپ B • اسفنجی",
    price: "۹۶۰,۰۰۰ تومان",
    installment: "۴ قسط ۲۴۰,۰۰۰ ت",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrD1UcHuPF5lf5RuCWvo2_I4DGLDeFAwVM370KYZDhxetvg3vwTHeuiE84MXJFD7cFuMWs5HmcQYi19wHJpaWH-CnnbpjziusUnpv3z1I56MMHes7_BI-ap8c2ALDLuN-j679MeMH8yPzaD63nqBfz5J1-F1Pzl8_U1NL5nDvoYf04VVHlGeV_V-pazoG591-jX_L2TNdGWeNSJEXTxP9CkAZASusyDnzTwd3-Kip1jtyDz2AMQUJHFSK12Q",
  },
  {
    name: "ست توری عروسکی یاس",
    badge: "کاپ C • توری",
    price: "۱,۶۴۰,۰۰۰ تومان",
    installment: "۴ قسط ۴۱۰,۰۰۰ ت",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9keYyvVn61DwSkLO8spQu_tVDHvAkRCuVIB-wyDB11APRvSNRF7n-R_2REa2tGHTfmqJxgbfYANHUCABToMFIB2MVWYqZnzzNjZADpyYBetVU1gMqtM-QACMyAhXkZXeGZ3mWKEKbfIPnH5pvRUAiuWBtsXol6ATmo02LYHxGHqqcldOFwmtiexpXQbS3r711ym3cN8fEmFpV7H5r5ykVKuMTv7A9rpaA1Ny4wu3q4HB428ZpPlYcRA",
  },
  {
    name: "سوتین ابریشمی ماهور",
    badge: "کاپ A • بدون فنر",
    price: "۱,۱۲۰,۰۰۰ تومان",
    installment: "۴ قسط ۲۸۰,۰۰۰ ت",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrA5HDZSVeDnlqQCkq2jXoFf1qzY7NSh6XcB9wQ3BRxBgG_kDa51FQvV7CjsHfV4PkK1371gz5-jW08j89qr3zn34iL02KENQg4Yp3A8dv-eo6Of6IJ4bqOlkhd4M2b9Rib-k2vHTPlpDCswgP70rXa8Lz1L0obhUHjzbZqCMOOr9Du3JErM9finruroMWgk5g7EuvKN8gFhSr7s9lZDf38ths8httynhgS38oeZrR4t2wH3ihw1c_Igr3kw",
  },
  {
    name: "سوتین دانتل نسرین",
    badge: "کاپ D • فنردار",
    price: "۱,۳۵۰,۰۰۰ تومان",
    installment: "۴ قسط ۳۳۷,۵۰۰ ت",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBgPjM7HM8IpDjBDV6rjXPwdDcWWw4FArK40JFj7n0sOd0WOe69AvTcLvTEYK8ZRY4qVy4oYMGIQpVQH_yYFezi032eemUnPr-4JQhAqGA0NpqkHw0CYDsIVBtsJ_7gzWRJup0-Dw31cpuEOPWFI6-ZVqBKLM0f3MMOxWiZect4BddP1L0ohg_X2dkHBsHTapZ1T7WeX9q87DuAdfpPVOJt38-vasLWKSm4yoTqcRtVjgtp2L-Fmkri4r6Xb71q",
  },
];

export function FeaturedProducts() {
  return (
    <div className="w-full container-page mt-4">
      <div className="rounded-xl bg-primary p-5 lg:p-6 flex flex-col lg:flex-row items-stretch gap-6 overflow-hidden">
        {/* right section */}
        <div className="lg:w-[26%] shrink-0 flex flex-col justify-between gap-6 py-2 ps-2 text-on-primary">
          {/* title */}
          <div className="space-y-3">
              {/* badge */}
            <span className="inline-block px-3 py-1 rounded-full bg-surface-card/15 text-on-primary text-caption font-caption">
              منتخب کارگاه
            </span>

            <h1 className="text-headline-md font-headline text-on-primary text-balance">
              منتخب‌های کارگاه گرشا
            </h1>
            <p className="text-body-md font-body text-on-primary/90">
              پرفروش‌ترین محصولات گرشا
            </p>
          </div>

          {/* button all products */}
          <Link
            href="/products"
            className="inline-flex items-center justify-center w-full px-5 py-3 rounded-md bg-surface-card text-primary hover:bg-soft-tint text-label-lg font-label transition-colors duration-state-change"
          >
            مشاهده همه محصولات
          </Link>
        </div>

        {/* left sliding products */}
        <div className="w-full lg:w-[74%] min-w-0">
          <Swiper
            dir="rtl"
            modules={[Autoplay]}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            rewind
            spaceBetween={12}
            slidesPerView={1.3}
            breakpoints={{
              480: { slidesPerView: 1.8, spaceBetween: 12 },
              640: { slidesPerView: 2.3, spaceBetween: 16 },
              768: { slidesPerView: 3, spaceBetween: 16 },
              1024: { slidesPerView: 3, spaceBetween: 16 },
              1280: { slidesPerView: 3.5, spaceBetween: 16 },
            }}
          >
            {products.map((product) => (
              <SwiperSlide key={product.name} className="h-auto!">
                <div className="h-full bg-surface-card rounded-lg p-3.5 flex flex-col justify-between gap-3">
                  {/* image and title */}
                  <div className="space-y-3">
                    <div className="relative aspect-3/4 w-full overflow-hidden rounded-md bg-surface-muted border border-border-subtle">
                      <img
                        src={product.img}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-2.5 inset-s-2.5 px-2.5 py-0.5 rounded-full bg-surface-card/95 border border-border-subtle text-caption font-caption text-text-primary">
                        {product.badge}
                      </span>
                    </div>
                    <h2 className="text-label-lg font-headline text-text-primary truncate">
                      {product.name}
                    </h2>
                  </div>

                  {/* price */}
                  <div className="space-y-2 pt-2 border-t border-border-subtle">
                    <div className="text-price font-price text-text-primary tabular-nums">
                      {product.price}
                    </div>
                    <div className="px-2.5 py-1 rounded-full bg-snapppay-bg text-on-snapppay-bg text-caption font-caption text-center tabular-nums">
                      {product.installment}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
}
