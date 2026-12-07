import { FeaturedProducts } from "@/app/components/layout/FeaturedProducts";
import { ProductCategories } from "@/app/components/templates/ProductCategories";
import { ShopByCup } from "@/app/components/templates/ShopByCup";
import { ValueStrip } from "@/app/components/templates/ValueStrip";



const categories = [
  {
    title: "سوتین تک",
    desc: "طراحی روزمره، توری و بدون درز",
    count: "۲۴ مدل",
    alt: "سوتین تک گرشا",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBfQM2IezHaVkL3-y8QjhR9vu1dv-f8WW8aDyTvaAtRq4Wvs9lQUa5QNhUx01ek1m9uPMmlXqbHvYTfpRMYp2LN5FTl7OHa6ry8oqGa8Ftwh1_wfNTtGoGUVZ7TlUS60N2u2F3l5E_Ap_xl7WnbpewGgTcWtG5iYOX15EiXaBBRTgkZ4ZMHmJsRGhjuKiDtcL9cwHPo66oFO6Fpw4je3UneevdqQwx2l6eUob0n8YlyPBnss0wpcminOgbsYg",
  },
  {
    title: "سوتین ست",
    desc: "ست‌های هماهنگ ابریشمی و دانتل",
    count: "۱۴ مدل",
    alt: "سوتین ست گرشا",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrCJqjr_zu28S1xdZE4HUPaVsS07TZ3GVowIbgnunHgKExn7y1jlj37_7e6urv-44ESwkjagHrbtAyCWDqQu9YZMnmcX_P3_Kzy6GhM1Q4v0SfBq0HD2RXvBxZjvhjKxHrAmAazaz6CnnjO6s2seAE9FC_i5LZcBSP4ZTUy9qUhJ9BnHIN_n1dMMZKsBBCRxsRZa3MtN6IUXZIncFF7TxOM3N0FY82-Dt_sp3l6jLAmenXDrwRbB6Tvmtg",
  },
];

const cups = [
  { label: "کاپ A", desc: "فرم طبیعی و سبک" },
  { label: "کاپ B", desc: "پرطرفدارترین فرم", highlight: true },
  { label: "کاپ C", desc: "پوشش و حمایت کامل" },
  { label: "کاپ D", desc: "بندهای پهن و راحت" },
];

const products = [
  {
    name: "نیم‌تنه توری و ابریشمی آوا",
    badge: "کاپ B • فنردار",
    price: "۱,۲۸۰,۰۰۰ تومان",
    installment: "۴ قسط ۳۲۰,۰۰۰ تومانی",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBfQM2IezHaVkL3-y8QjhR9vu1dv-f8WW8aDyTvaAtRq4Wvs9lQUa5QNhUx01ek1m9uPMmlXqbHvYTfpRMYp2LN5FTl7OHa6ry8oqGa8Ftwh1_wfNTtGoGUVZ7TlUS60N2u2F3l5E_Ap_xl7WnbpewGgTcWtG5iYOX15EiXaBBRTgkZ4ZMHmJsRGhjuKiDtcL9cwHPo66oFO6Fpw4je3UneevdqQwx2l6eUob0n8YlyPBnss0wpcminOgbsYg",
    swatches: [
      "bg-swatch-plum ring-2 ring-primary ring-offset-2 ring-offset-surface-card",
      "bg-swatch-black",
      "bg-swatch-nude border border-border-subtle",
    ],
  },
  {
    name: "سوتین روزمره بدون درز ژیلا",
    badge: "کاپ B • اسفنجی",
    price: "۹۶۰,۰۰۰ تومان",
    installment: "۴ قسط ۲۴۰,۰۰۰ تومانی",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrDVFXcUES7cLck9uvuTjscF4W7EA69EMijrAm6bdQWVPpAk_592tRrMtF4YbgwdhDST2yaBd9ugMCucjPVbiiTLLYRqt7kZUrDc132Am66DejJBc3SSvbsVeKzhJWm-TBzGj65kff_wcCk6liYpHDh7is4kGHxLhNKLpdcOpFK3JIMX9HgcR6S4LAlQ0_AX8g8INlAPGZjUos5pL4hmNOgxI__Ezv9vpLADkBkQ3grHu1La0H8P0o3YeB9m",
    swatches: [
      "bg-swatch-nude ring-2 ring-primary ring-offset-2 ring-offset-surface-card border border-border-subtle",
      "bg-swatch-black",
      "bg-swatch-white border border-border-subtle",
    ],
  },
  {
    name: "ست توری عروسکی یاس",
    badge: "کاپ C • فنردار",
    price: "۱,۶۴۰,۰۰۰ تومان",
    installment: "۴ قسط ۴۱۰,۰۰۰ تومانی",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrCJqjr_zu28S1xdZE4HUPaVsS07TZ3GVowIbgnunHgKExn7y1jlj37_7e6urv-44ESwkjagHrbtAyCWDqQu9YZMnmcX_P3_Kzy6GhM1Q4v0SfBq0HD2RXvBxZjvhjKxHrAmAazaz6CnnjO6s2seAE9FC_i5LZcBSP4ZTUy9qUhJ9BnHIN_n1dMMZKsBBCRxsRZa3MtN6IUXZIncFF7TxOM3N0FY82-Dt_sp3l6jLAmenXDrwRbB6Tvmtg",
    swatches: [
      "bg-swatch-white ring-2 ring-primary ring-offset-2 ring-offset-surface-card border border-border-subtle",
      "bg-swatch-plum",
      "bg-swatch-black",
    ],
  },
];

const stroke = {
  stroke: "#861473",
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export default function Home() {
  return (
    <>
      <FeaturedProducts />
      <ProductCategories />
      <ShopByCup />
      <ValueStrip />
    </>
  );
}
