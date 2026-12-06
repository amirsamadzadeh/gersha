"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Search, X } from "lucide-react";

type SearchProduct = {
  id: string;
  name: string;
  price: number;
  image: string;
};

const MAX_RESULTS = 5;
const MIN_QUERY_LENGTH = 2;
const DEBOUNCE_MS = 250;

// mock data (replace with api call later)
const mockProducts: SearchProduct[] = [
  {
    id: "1",
    name: "نیم‌تنه توری آوا",
    price: 1280000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBCg-KnyF4RPTu_ny98FwwyMkE31Nz5Zn05I3stV0t4BSIypmO9CIK1crdVhAHr5lzovZq1oloiMS-69PhDwCpZHCjM7dEHlfPaT42n79KsSOl9LLfJ-VMG2f1kUPrrX-i1YNeo8NYPA8qtzvvsJG-qPcQzEiJpjseEu8UO6NkpWG_jsGxAcZGbaL1kFnViIRrhyaePzplrAzfp6puQ8QPFHwWw2Fyi7vJvH-RbrgE1w5J-zBUxBQF0fIr_oQ",
  },
  {
    id: "2",
    name: "سوتین بدون درز ژیلا",
    price: 960000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD1UcHuPF5lf5RuCWvo2_I4DGLDeFAwVM370KYZDhxetvg3vwTHeuiE84MXJFD7cFuMWs5HmcQYi19wHJpaWH-CnnbpjziusUnpv3z1I56MMHes7_BI-ap8c2ALDLuN-j679MeMH8yPzaD63nqBfz5J1-F1Pzl8_U1NL5nDvoYf04VVHlGeV_V-pazoG591-jX_L2TNdGWeNSJEXTxP9CkAZASusyDnzTwd3-Kip1jtyDz2AMQUJHFSK12Q",
  },
  {
    id: "3",
    name: "ست توری عروسکی یاس",
    price: 1640000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrC9keYyvVn61DwSkLO8spQu_tVDHvAkRCuVIB-wyDB11APRvSNRF7n-R_2REa2tGHTfmqJxgbfYANHUCABToMFIB2MVWYqZnzzNjZADpyYBetVU1gMqtM-QACMyAhXkZXeGZ3mWKEKbfIPnH5pvRUAiuWBtsXol6ATmo02LYHxGHqqcldOFwmtiexpXQbS3r711ym3cN8fEmFpV7H5r5ykVKuMTv7A9rpaA1Ny4wu3q4HB428ZpPlYcRA",
  },
  {
    id: "4",
    name: "سوتین ابریشمی ماهور",
    price: 1120000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrA5HDZSVeDnlqQCkq2jXoFf1qzY7NSh6XcB9wQ3BRxBgG_kDa51FQvV7CjsHfV4PkK1371gz5-jW08j89qr3zn34iL02KENQg4Yp3A8dv-eo6Of6IJ4bqOlkhd4M2b9Rib-k2vHTPlpDCswgP70rXa8Lz1L0obhUHjzbZqCMOOr9Du3JErM9finruroMWgk5g7EuvKN8gFhSr7s9lZDf38ths8httynhgS38oeZrR4t2wH3ihw1c_Igr3kw",
  },
  {
    id: "5",
    name: "سوتین دانتل نسرین",
    price: 1350000,
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBgPjM7HM8IpDjBDV6rjXPwdDcWWw4FArK40JFj7n0sOd0WOe69AvTcLvTEYK8ZRY4qVy4oYMGIQpVQH_yYFezi032eemUnPr-4JQhAqGA0NpqkHw0CYDsIVBtsJ_7gzWRJup0-Dw31cpuEOPWFI6-ZVqBKLM0f3MMOxWiZect4BddP1L0ohg_X2dkHBsHTapZ1T7WeX9q87DuAdfpPVOJt38-vasLWKSm4yoTqcRtVjgtp2L-Fmkri4r6Xb71q",
  },
];

// mock data (replace with real popular searches later)
const popularSearches: string[] = [
  "سوتین ست",
  "کاپ B",
  "بدون فنر",
  "توری و دانتل",
  "بدون درز",
];

// unify arabic/persian letters and ignore half-space
const normalize = (text: string) =>
  text
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, "")
    .trim()
    .toLowerCase();

export function SearchBar() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [open, setOpen] = useState<boolean>(false);
  const [query, setQuery] = useState<string>("");
  const [debouncedQuery, setDebouncedQuery] = useState<string>("");

  const close = () => setOpen(false);

  // focus input when opened and close with escape
  useEffect(() => {
    if (!open) return;

    inputRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // wait for the user to stop typing
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [query]);

  const hasQuery: boolean = normalize(debouncedQuery).length >= MIN_QUERY_LENGTH;

  const results: SearchProduct[] = useMemo(() => {
    if (!hasQuery) return [];

    const value = normalize(debouncedQuery);
    return mockProducts
      .filter((product) => normalize(product.name).includes(value))
      .slice(0, MAX_RESULTS);
  }, [debouncedQuery, hasQuery]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const value = query.trim();
    if (!value) return;

    router.push(`/products?search=${encodeURIComponent(value)}`);
    close();
  };

  return (
    <>
      {/* search icon */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="جستجو"
        className="flex w-10 h-10 p-2.5 items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
      >
        <Search strokeWidth={1.75} />
      </button>

      {/* overlay (covers the navbar so nothing gets pushed) */}
      <div
        aria-hidden={!open}
        className={`absolute inset-0 z-10 bg-surface-canvas transition-[opacity,visibility] duration-200 ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <form
          onSubmit={handleSubmit}
          dir="rtl"
          className="w-full h-full px-4 lg:px-8 flex items-center gap-3 lg:grid lg:grid-cols-[1fr_minmax(0,42rem)_1fr] lg:gap-8"
        >
          {/* logo (desktop only, same place as the navbar) */}
          <Link
            href="/"
            onClick={close}
            className="hidden lg:flex items-center justify-self-start"
          >
            <Image
              src="/LogoDesktop.png"
              width={105}
              height={30}
              alt="لوگوی گرشا"
            />
          </Link>

          {/* input and results */}
          <div className="relative flex-1">
            {/* input */}
            <div className="flex items-center gap-2 h-11 px-3 rounded-md border border-border-subtle bg-surface-card focus-within:border-primary transition-colors duration-state-change">
              <Search
                size={20}
                strokeWidth={1.75}
                className="shrink-0 text-text-secondary"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="جستجوی محصول، دسته‌بندی یا کاپ..."
                className="w-full bg-transparent text-body-md font-body text-text-primary placeholder:text-text-secondary outline-none"
              />
            </div>

            {/* results dropdown */}
            {hasQuery ? (
              <div className="absolute inset-x-0 top-full z-50 mt-2 flex max-h-[70vh] flex-col gap-1 overflow-y-auto rounded-lg border border-border-subtle bg-surface-card p-2 text-right shadow-lg">
                {results.length > 0 ? (
                  <>
                    {results.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.id}`}
                        onClick={close}
                        className="flex items-center gap-3 rounded-md p-2 hover:bg-surface-muted transition-colors duration-state-change"
                      >
                        <Image
                          alt={product.name}
                          src={product.image}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-md object-cover"
                        />
                        <p className="min-w-0 flex-1 truncate text-label-lg font-label text-text-primary">
                          {product.name}
                        </p>
                        <span className="whitespace-nowrap text-caption font-caption text-text-secondary tabular-nums">
                          {product.price.toLocaleString("fa-IR")} تومان
                        </span>
                      </Link>
                    ))}

                    {/* all results */}
                    <Link
                      href={`/products?search=${encodeURIComponent(debouncedQuery.trim())}`}
                      onClick={close}
                      className="mt-1 flex items-center justify-center gap-1 border-t border-border-subtle pt-3 pb-1 text-label-lg font-label text-primary hover:text-primary-hover transition-colors duration-state-change"
                    >
                      مشاهده همه نتایج «{debouncedQuery.trim()}»
                      <ChevronLeft size={18} />
                    </Link>
                  </>
                ) : (
                  <p className="p-4 text-center text-body-md font-body text-text-secondary">
                    محصولی با این عنوان پیدا نشد.
                  </p>
                )}
              </div>
            ) : null}

            {/* popular searches */}
            {!hasQuery ? (
              <div className="absolute inset-x-0 top-full z-50 mt-2 space-y-3 rounded-lg border border-border-subtle bg-surface-card p-4 text-right shadow-lg">
                <p className="text-caption font-caption text-text-secondary">
                  جستجوهای پرطرفدار
                </p>
                <div className="flex flex-wrap gap-2">
                  {popularSearches.map((item) => (
                    <Link
                      key={item}
                      href={`/products?search=${encodeURIComponent(item)}`}
                      onClick={close}
                      className="rounded-full border border-border-subtle px-3 py-1 text-caption font-caption text-text-primary hover:border-primary hover:text-primary transition-colors duration-state-change"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* close button */}
          <button
            type="button"
            onClick={close}
            aria-label="بستن جستجو"
            className="flex w-10 h-10 shrink-0 items-center justify-center lg:justify-self-end rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
          >
            <X strokeWidth={1.75} />
          </button>
        </form>
      </div>
    </>
  );
}