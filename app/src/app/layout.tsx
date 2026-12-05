import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "گرشا | فروشگاه تخصصی لباس زیر زنانه",
  description: "سوتین تک و ست با پرداخت قسطی اسنپ‌ پی",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans bg-canvas text-ink antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
