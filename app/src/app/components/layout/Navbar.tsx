"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { SearchBar } from "../ui/home/SearchBar";
import CartSection from "../templates/Navbar/CartSection";
import { UserSection } from "../templates/Navbar/UserSection";
import { CartSlider } from "../templates/Navbar/CartSlider";
import { MobileMenu } from "../ui/home/MobileMenu";

type NavLink = {
  title: string;
  href: string;
};

const navLinks: NavLink[] = [
  { title: "سوتین تک", href: "/products" },
  { title: "سوتین ست", href: "/products?category=sets" },
  { title: "بر اساس کاپ", href: "/#by-cup" },
  { title: "راهنمای سایز", href: "/size-guide" },
];

export const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="block w-full border-b border-b-border-subtle sticky bg-surface-canvas/95 top-0 z-30">
      {/* Mobile Menu */}
      <div className="container-page flex md:hidden justify-between items-center h-16.25">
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

      {/* Desktop Menu */}
      <div className="container-page hidden md:flex justify-between items-center h-20">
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
          {navLinks.map((link) => (
            <li key={link.title}>
              <Link
                href={link.href}
                className={`text-label-lg font-label hover:text-primary transition-colors duration-state-change ${pathname === link.href ? "text-primary" : "text-text-secondary"}`}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>

        {/* icons and search bar */}
        <div className="flex items-center gap-7">
          {/* search bar icon */}
          <SearchBar />

          {/* profile */}
          <UserSection user={null} />

          {/* cart icon */}
          <CartSection />
        </div>
      </div>
    </header>
  );
};
