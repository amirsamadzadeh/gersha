export type NavLink = {
  title: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { title: "همه محصولات", href: "/products" },
  { title: "سوتین ست", href: "/products?category=sets" },
  { title: "بر اساس کاپ", href: "/#by-cup" },
  { title: "راهنمای خرید", href: "/size-guide" },
];
