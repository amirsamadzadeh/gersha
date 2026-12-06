import Link from "next/link";
import { MdKeyboardArrowDown } from "react-icons/md";
import { User } from "lucide-react";
// import { logoutAction } from "@/app/actions/auth";

type User = {
  name?: string | null;
  role: "ADMIN" | "USER";
};

type Props = {
  user: User | null;
};

type MenuLink = {
  title: string;
  href: string;
};

const adminLinks: MenuLink[] = [
  { title: "داشبورد ادمین", href: "/control-panel" },
  { title: "مدیریت محصولات", href: "/control-panel/products" },
];

const userLinks: MenuLink[] = [
  { title: "داشبورد", href: "/dashboard" },
  { title: "سفارش ها", href: "/dashboard/orders" },
  { title: "اطلاعات کاربری", href: "/dashboard/profile" },
];

export function UserSection({ user }: Props) {
  // guest
  if (!user) {
    return (
      <Link
        href="/login-register"
        className="flex w-10 h-10 p-2.5 items-center justify-center rounded-md text-text-primary hover:bg-surface-muted transition-colors duration-state-change cursor-pointer"
      >
        <User size={20} />
        {/* <span>ورود / ثبت نام</span> */}
      </Link>
    );
  }

  const isAdmin = user.role === "ADMIN";
  const links = isAdmin ? adminLinks : userLinks;

  return (
    <div className="relative group">
      {/* user button */}
      <div className="flex flex-row-reverse items-center justify-center gap-2 rounded-sm cursor-pointer px-4 py-2">
        <span>{isAdmin ? "داشبورد" : user.name || "حساب کاربری"}</span>
        <MdKeyboardArrowDown size={16} />
      </div>

      {/* dropdown */}
      <div
        dir="rtl"
        className="absolute right-0 top-full z-50 hidden flex-col gap-1 p-1 text-right bg-white border border-gray-100 rounded-lg shadow-md group-hover:flex"
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="text-sm text-nowrap hover:bg-gray-100 w-full py-1 px-3 rounded-md"
          >
            {link.title}
          </Link>
        ))}

        {/* logout button */}
        <form className="border-t border-gray-100 pt-1">
          <button
            type="submit"
            className="text-sm text-red-700 hover:bg-gray-100 w-full py-1 px-3 rounded-md cursor-pointer text-right"
          >
            خروج
          </button>
        </form>
      </div>
    </div>
  );
}