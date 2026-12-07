import { Navbar } from "@/app/components/layout/navbar/Navbar";
import { Footer } from "@/app/components/layout/Footer";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}