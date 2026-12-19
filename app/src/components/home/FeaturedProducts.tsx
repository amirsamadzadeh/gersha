"use client";

import Link from "next/link";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { featuredProducts } from "@/data/products";
import { formatInstallment, formatPrice } from "@/lib/format";

export function FeaturedProducts() {
  const [emblaRef] = useEmblaCarousel(
    {
      direction: "rtl",
      align: "start",
      containScroll: "trimSnaps",
    },
    [
      Autoplay({
        delay: 3000,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ],
  );

  return (
    <div className="w-full container-page mt-4">
      <div className="rounded-xl bg-primary p-5 lg:p-6 flex flex-col lg:flex-row items-stretch gap-6 overflow-hidden">
        {/* right section */}
        <div className="lg:w-[26%] shrink-0 flex flex-col justify-between gap-6 py-2 ps-2 text-on-primary">
          {/* title */}
          <div className="space-y-3">
            {/* badge */}
            <span className="inline-block px-3 py-1 rounded-full bg-surface-card/15 text-on-primary text-caption">
              منتخب کارگاه
            </span>

            <h1 className="text-headline-md text-on-primary text-balance">
              منتخب‌های کارگاه گرشا
            </h1>
            <p className="text-body-md text-on-primary/90">
              پرفروش‌ترین محصولات گرشا
            </p>
          </div>

          {/* button all products */}
          <Link
            href="/products"
            className="inline-flex items-center justify-center w-full px-5 py-3 rounded-md bg-surface-card text-primary hover:bg-soft-tint text-label-lg transition-colors duration-state-change"
          >
            مشاهده همه محصولات
          </Link>
        </div>

        {/* left sliding products */}
        <div className="w-full lg:w-[74%] min-w-0">
          {/* Embla Viewport */}
          <div className="overflow-hidden" ref={emblaRef} dir="rtl">
            {/* Embla Container */}
            <div className="flex -ms-3 sm:-ms-4">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="min-w-0 shrink-0 grow-0 ps-3 sm:ps-4 basis-[77%] min-[480px]:basis-[55.5%] sm:basis-[43.5%] md:basis-1/3 xl:basis-[28.57%]"
                >
                  <div className="h-full bg-surface-card rounded-lg p-3.5 flex flex-col justify-between gap-3">
                    {/* image and title */}
                    <div className="space-y-3">
                      <div className="relative aspect-3/4 w-full overflow-hidden rounded-md bg-surface-muted border border-border-subtle">
                        <Image
                          src={product.img}
                          alt={product.name}
                          fill
                          sizes="(max-width: 480px) 77vw, (max-width: 640px) 55vw, (max-width: 768px) 43vw, (max-width: 1280px) 33vw, 25vw"
                          className="object-cover"
                        />
                        <span className="absolute top-2.5 inset-s-2.5 px-2.5 py-0.5 rounded-full bg-surface-card/95 border border-border-subtle text-caption text-text-primary">
                          کاپ {product.cup} • {product.type}
                        </span>
                      </div>
                      <h2 className="text-label-lg text-text-primary truncate">
                        {product.name}
                      </h2>
                    </div>

                    {/* price */}
                    <div className="space-y-2 pt-2 border-t border-border-subtle">
                      <div className="text-price text-text-primary tabular-nums">
                        {formatPrice(product.price)}
                      </div>
                      <div className="px-2.5 py-1 rounded-full bg-snapppay-bg text-on-snapppay-bg text-caption text-center tabular-nums">
                        {formatInstallment(product.price)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
