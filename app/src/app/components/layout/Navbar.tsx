"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { CartButton } from "../ui/home/CartButton";
import { SearchBar } from "../ui/home/SearchBar";
import CartSection from "../templates/Navbar/CartSection";
import { UserSection } from "../templates/Navbar/UserSection";
import { CartSlider } from "../templates/Navbar/CartSlider";
import { MobileMenu } from "../ui/home/MobileMenu";

export const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  return (
    <header className="block child:items-center child:justify-between  w-full border-b border-b-border-subtle sticky bg-surface-canvas/95  top-0 z-30">
      {/* Mobile Menu */}
      <div className="flex md:hidden justify-between h-16.25 items-center px-4 py-3">
        {/* Menu icon */}
        <MobileMenu user={null} />

        {/* GershLink Logo */}
        <Link href="/">
          <Image
            src="/LogoMobile.png"
            width={102}
            height={32}
            alt="لوگوی گرشا"
          />
        </Link>

        {/* search and cart */}
<div className="flex items-center gap-1">
  <SearchBar />
  <CartSlider />
</div>
      </div>

      {/* Desktop Menu after Npx */}
      <div className="hidden md:flex justify-between h-20 px-8 py-5">
        {/* GershLink Logo */}
        <Link
          href="/"
          className="w-auto h-auto flex justify-center items-center"
        >
          <Image
            src="/LogoDesktop.png"
            width={105}
            height={30}
            alt="لوگوی گرشا"
          />
        </Link>

        {/* list items in middle */}
        <ul className="hidden lg:flex items-center gap-8">
          <Link
            href="/"
            className="text-label-lg font-label text-primary hover:text-primary transition-colors duration-state-change"
          >
            سوتین تک
          </Link>
          <Link
            href="/"
            className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change"
          >
            سوتین ست
          </Link>
          <Link
            href="/"
            className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change"
          >
            بر اساس کاپ
          </Link>
          <Link
            href="/"
            className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change"
          >
            راهنمای سایز
          </Link>
        </ul>

        {/* icons and search bar */}
        <div className="hidden md:flex items-center gap-7 p-2.5">
          {/* search bar icon */}
          <SearchBar />

          {/* profile */}
          {/* <button className="flex w-10 h-10 p-2.5 items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer">
            <User strokeWidth={1.4} />
          </button> */}
          <UserSection user={null}/>

          {/* cart icon */}
          {/* <CartButton count={0} /> */}
          <CartSection />
        </div>
      </div>
    </header>
  );
};
