import "./globals.css";
import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import { AppToaster } from "@/app/components/ui/AppToaster";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "گرشا | فروشگاه تخصصی لباس زیر زنانه",
    template: "%s | گرشا",
  },
  description: "سوتین تک و ست با پرداخت قسطی اسنپ‌پی",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" className={vazirmatn.variable}>
      <body className="font-sans bg-canvas text-ink antialiased">
        {children}
        <AppToaster />
      </body>
    </html>
  );
}