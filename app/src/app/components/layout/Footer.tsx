"use client";
import { useState } from "react";
import Link from "next/link";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaInstagram } from "react-icons/fa6";
import { RiTelegram2Fill } from "react-icons/ri";
import { RiTwitterXLine } from "react-icons/ri";
import ScrollToTop from "@/app/utils/ScrollToTop";

export function Footer() {
  const [pageStatus, setPagestatus] = useState<boolean>(false);
  const [linksStatus, setlinksStatus] = useState<boolean>(false);
  const [categorieStatus, setCategorieStatus] = useState<boolean>(false);
  const [accountStatus, setAccountPage] = useState<boolean>(false);
  return (
    <div className="w-full bg-surface border-t border-t-border-subtle mt-10 ">
      {/* wrapper */}
      <div className="px-2 md:px-3 lg:px-5 xl:px-7 2xl:px-12 pt-5">
        {/* contact section  && link section*/}
        <div
          className="flex flex-col lg:grid lg:grid-cols-6 lg:gap-4 lg:py-10 "
          dir="rtl"
        >
          {/* contact section */}
          <div className="lg:col-span-2">
            {/* Mobile */}
            <div className="flex flex-col lg:hidden text-right py-4">
              <h3 className="text-[#1e1e20] text-base md:text-lg font-black">
                اطلاعات تماس
              </h3>
              <p className="text-secondary text-sm md:text-base">
                تهران , محلاتی
              </p>
              <div
                className="grid grid-cols-6 mt-2 py-5 gap-5 items-start "
                dir="rtl"
              >
                <div className=" col-span-3 gap-1 flex flex-col ">
                  <h3 className="text-[#1e1e20] text-base font-black">
                    شماره تماس
                  </h3>
                  <a
                    href="09194059217"
                    className="font-body text-secondary text-sm leading-5 md:text-base"
                  >
                    09194059217
                  </a>
                </div>

                <div className=" col-span-3 gap-1 flex flex-col">
                  <h3 className="text-[#1e1e20] text-base font-black">
                    ساعت کاری
                  </h3>
                  <p className="text-secondary text-sm">09:00 الی 20:00</p>
                </div>

                <div className=" col-span-3 gap-1 flex flex-col py-4">
                  <h3 className="text-[#1e1e20] text-base font-black">ایمیل</h3>
                  <a
                    href="mailto:info@test.com"
                    className="text-secondary text-sm"
                  >
                    info@test.com
                  </a>
                </div>
              </div>
            </div>

            {/* Desktop */}
            <div className="hidden lg:flex flex-col  text-right ">
              <h3 className="text-[#1e1e20] text-xl font-black">
                اطلاعات تماس
              </h3>
              <p className="text-secondary text-base md:text-base">
                تهران، محلاتی
              </p>
              <div
                className="grid grid-cols-6 mt-2 py-5 gap-5 items-start "
                dir="rtl"
              >
                <div className=" col-span-3 gap-1 flex flex-col ">
                  <h3 className="text-[#1e1e20] text-xl font-black">
                    شماره تماس
                  </h3>
                  <a href="02100" className="text-secondary text-base">
                    09194059217
                  </a>
                </div>

                <div className=" col-span-3 gap-1 flex flex-col">
                  <h3 className="text-[#1e1e20] text-xl font-black">
                    ساعت کاری
                  </h3>
                  <p className="text-secondary text-base">09:00 الی 20:00</p>
                </div>

                <div className=" col-span-3 gap-1 flex flex-col py-4">
                  <h3 className="text-[#1e1e20] text-xl font-black">ایمیل</h3>
                  <a
                    href="mailto:info@test.com"
                    className="text-secondary text-base"
                  >
                    info@test.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* links section */}
          <div className="lg:col-span-4 lg:justify-between">
            {/* Mobile */}
            <div className="flex flex-col lg:hidden">
              <div className="border-b border-b-border-subtle  pb-3">
                {/* title */}
                <div
                  className="flex flex-row justify-between items-center curser-pointer hover:text-primary transition-all ease-in"
                  onClick={() => setPagestatus((prevState) => !prevState)}
                >
                  <h3
                    className={`${pageStatus ? "text-primary" : "text-[#1e1e20]"} md:text-lg font-black hover:text-primary`}
                  >
                    صفحات
                  </h3>
                  <MdKeyboardArrowDown />
                </div>
                {/* links */}
                <div
                  className={`flex flex-col  gap-2.5 lg:gap-4 mt-1 ${pageStatus ? "visible" : "hidden"}`}
                >
                  <Link
                    href="/products"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    محصولات
                  </Link>

                  <Link
                    href="/faq"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    سوالات متداول
                  </Link>

                  <Link
                    href="/about-us"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    درباره ما
                  </Link>

                  <Link
                    href="/contact-us"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    تماس با ما
                  </Link>

                  <Link
                    href="/dashboard"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    داشبورد
                  </Link>
                </div>
              </div>

              <div className="border-b border-b-border-subtle  pb-3">
                {/* title */}
                <div
                  className="flex flex-row justify-between text-[#1e1e20] font-black pb-3 pt-3 items-center curser-pointer hover:text-primary"
                  onClick={() => setlinksStatus((prevState) => !prevState)}
                >
                  <h3
                    className={` ${linksStatus ? "text-primary" : "text-[#1e1e20]"} font-black  md:text-lg hover:text-primary`}
                  >
                    لینک های مفید
                  </h3>
                  <MdKeyboardArrowDown />
                </div>
                {/* links */}
                <div
                  className={`flex flex-col  gap-2.5 lg:gap-4 mt-1 ${linksStatus ? "visible" : "hidden"}`}
                >
                  <Link
                    href="/dashboard"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    داشبورد
                  </Link>
                  <Link
                    href="/products"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    محصولات
                  </Link>
                </div>
              </div>

              <div className="border-b border-b-border-subtle pb-3">
                {/* title */}
                <div
                  className="flex flex-row justify-between text-[#1e1e20] font-black pb-3 pt-3 items-center curser-pointer hover:text-primary"
                  onClick={() => setCategorieStatus((prevState) => !prevState)}
                >
                  <h3
                    className={` ${categorieStatus ? "text-primary" : "text-[#1e1e20]"} font-black md:text-lg hover:text-primary`}
                  >
                    دسته بندی محصولات
                  </h3>
                  <MdKeyboardArrowDown />
                </div>
                {/* links */}
                <div
                  className={`flex flex-col  gap-2.5 lg:gap-4 mt-1 ${categorieStatus ? "visible" : "hidden"}`}
                >
                  <Link
                    href="/products?category=turkish-coffe"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    قهوه ترک
                  </Link>
                  <Link
                    href="/products?category=espresso"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    قهوه اسپرسو
                  </Link>
                  <Link
                    href="/products?category=brewed-coffe"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    قهوه دمی
                  </Link>
                  <Link
                    href="/products?category=syrup"
                    className="text-[#1e1e20b2] text-sm md:text-base  hover:text-primary"
                  >
                    سیروپ ها
                  </Link>
                </div>
              </div>

              <div className="border-b border-b-border-subtle pb-3">
                {/* title */}
                <div
                  className="flex flex-row justify-between  font-black text-[#1e1e20b2] hover:text-primary pb-3 pt-3 items-center curser-pointer"
                  onClick={() => setAccountPage((prevState) => !prevState)}
                >
                  <h3
                    className={` ${accountStatus ? "text-primary" : "text-[#1e1e20]"} md:text-lg font-black hover:text-primary`}
                  >
                    حساب کاربری
                  </h3>
                  <MdKeyboardArrowDown />
                </div>
                {/* links */}
                <div
                  className={`flex flex-col  gap-2.5 lg:gap-4 mt-1 ${accountStatus ? "visible" : "hidden"}`}
                >
                  <Link
                    href="/dashboard/orders"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    سفارشات من
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    اطلاعات حساب
                  </Link>
                  <Link
                    href="/dashboard/addresses"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    آدرس ها
                  </Link>
                  <Link
                    href="/dashboard/wishLists"
                    className="text-[#1e1e20b2] text-sm md:text-base hover:text-primary"
                  >
                    علاقه مندی ها
                  </Link>
                </div>
              </div>
            </div>
            {/* Desktop */}
            <div className="hidden lg:grid lg:grid-cols-4 gap-8 text-right">
              <div>
                <h3 className="text-[#1e1e20] md:text-base font-black mb-2">
                  صفحات
                </h3>
                <div className="flex flex-col gap-2.5">
                  <Link
                    href="/products"
                    className="text-[#1e1e20b2] text-base md:text-base hover:text-primary"
                  >
                    محصولات
                  </Link>
                  <Link
                    href="/faq"
                    className="text-[#1e1e20b2] text-base md:text-base hover:text-primary"
                  >
                    سوالات متداول
                  </Link>
                  <Link
                    href="/about-us"
                    className="text-[#1e1e20b2] text-base md:text-base hover:text-primary"
                  >
                    درباره ما
                  </Link>

                  <Link
                    href="/contact-us"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    تماس با ما
                  </Link>
                </div>
              </div>

              <div>
                {/* title */}
                <h3 className=" text-[#1e1e20] font-black mb-2 text-base cursor-pointer">
                  لینک های مفید
                </h3>

                {/* links */}
                <div className="flex flex-col  gap-2.5  mt-1">
                  <Link
                    href="/dashboard/orders"
                    className="text-[#1e1e20b2] text-base  hover:text-primary"
                  >
                    سفارش ها
                  </Link>

                  <Link
                    href="/dashboard/wishlist"
                    className="text-[#1e1e20b2] text-base  hover:text-primary"
                  >
                    علاقه مندی ها
                  </Link>
                </div>
              </div>

              <div>
                {/* title */}
                <h3 className=" text-[#1e1e20] text-nowrap tracking-tight font-black mb-2 text-base cursor-pointer">
                  دسته بندی محصولات
                </h3>

                {/* links */}
                <div className="flex flex-col  gap-2.5 lg:gap-4 mt-1 ">
                  <Link
                    href={`/products?category=turkish-coffe`}
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    قهوه ترک
                  </Link>
                  <Link
                    href="/products?category=espresso"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    قهوه اسپرسو
                  </Link>
                  <Link
                    href="/products?category=brewed-coffe"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    قهوه دمی
                  </Link>
                  <Link
                    href="/products?category=syrups"
                    className="text-[#1e1e20b2] text-base  hover:text-primary"
                  >
                    سیروپ ها
                  </Link>
                </div>
              </div>

              <div>
                {/* title */}
                <h3 className=" text-[#1e1e20] mb-2 text-base font-black cursor-pointer">
                  حساب کاربری
                </h3>

                {/* links */}
                <div className="flex flex-col  gap-2.5 lg:gap-4 mt-1 ">
                  <Link
                    href="/dashboard/orders"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    سفارشات من
                  </Link>
                  <Link
                    href="/dashboard/profile"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    اطلاعات حساب
                  </Link>
                  <Link
                    href="/dashboard/addresses"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    آدرس ها
                  </Link>
                  <Link
                    href="/dashboard/wishLists"
                    className="text-[#1e1e20b2] text-base hover:text-primary"
                  >
                    علاقه مندی ها
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* end of contact section && link section */}

        {/* history */}
        <div className="flex flex-col items-start py-10" dir="rtl">
          <p className="text-black text-base text-right">
            گرشا یک فروشگاه تخصصی لباس زیر زنانه است که با هدف ارائه محصولات با
            کیفیت و متنوع به مشتریان خود فعالیت می‌کند. ما به دنبال ایجاد تجربه
            خریدی راحت و مطمئن برای شما هستیم.
          </p>
        </div>

        {/* icons and Scroll to Top*/}
        <div className="flex justify-between items-center gap-3 py-8 ">
          <div className="flex gap-3 items-center">
            <FaInstagram className=" size-5 opacity-50 hover:opacity-100 cursor-pointer" />
            <RiTelegram2Fill className=" size-5 opacity-50 hover:opacity-100 cursor-pointer" />
            <RiTwitterXLine className=" size-5 opacity-50 hover:opacity-100 cursor-pointer" />
          </div>

          <ScrollToTop />
        </div>
      </div>
    </div>
  );
}
