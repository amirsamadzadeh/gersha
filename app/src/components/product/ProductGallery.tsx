"use client";

import { useState } from "react";
import type { UIEvent } from "react";
import Image from "next/image";
import type { ProductImage } from "@/data/product-detail";

type ProductGalleryProps = {
  images: ProductImage[];
  badge?: string;
};

export function ProductGallery({ images, badge }: ProductGalleryProps) {
  const [active, setActive] = useState<number>(0);

  // mobile: keep the dots in sync with the swipe position
  const handleScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (!el.clientWidth) return;
    const index = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    setActive((prev) => (prev === index ? prev : index));
  };

  return (
    <div className="flex gap-3">
      {/* thumbnails (desktop only) */}
      {images.length > 1 ? (
        <div className="hidden w-20 shrink-0 flex-col gap-3 lg:flex">
          {images.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`نمایش تصویر ${(i + 1).toLocaleString("fa-IR")}`}
              aria-current={i === active ? "true" : undefined}
              className={`relative aspect-3/4 overflow-hidden rounded-md border bg-surface-muted cursor-pointer transition-colors duration-state-change ${
                i === active
                  ? "border-primary"
                  : "border-border-subtle hover:border-primary"
              }`}
            >
              <Image
                src={image.src}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      ) : null}

      {/* main image (mobile: swipe carousel, desktop: active image only) */}
      <div className="relative min-w-0 flex-1 overflow-hidden rounded-lg border border-border-subtle bg-surface-muted">
        <div
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:overflow-hidden"
        >
          {images.map((image, i) => (
            <div
              key={image.src}
              className={`relative aspect-4/5 w-full shrink-0 snap-center ${
                i === active ? "" : "lg:hidden"
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {badge ? (
          <span className="absolute top-3 inset-s-3 rounded-full border border-border-subtle bg-surface-card/95 px-3 py-1 text-caption text-text-primary">
            {badge}
          </span>
        ) : null}

        {/* dots (mobile only) */}
        {images.length > 1 ? (
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 lg:hidden"
          >
            {images.map((image, i) => (
              <span
                key={image.src}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-4 bg-primary" : "w-1.5 bg-primary/30"
                }`}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}