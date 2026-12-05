import "./globals.css"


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
    // <div className="bg-canvas text-text-primary font-body antialiased selection:bg-soft-tint selection:text-on-soft-tint flex flex-col min-h-screen">
    //   {/* Sticky RTL Navbar */}
    //   <header className="sticky top-0 z-30 bg-surface-canvas/95 border-b border-border-subtle">
    //     <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
    //       <a
    //         href="#"
    //         className="flex items-center rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    //         aria-label="گرشا"
    //       >
    //         <svg
    //           viewBox="0 0 180 56"
    //           className="h-9 w-auto"
    //           fill="none"
    //           xmlns="http://www.w3.org/2000/svg"
    //           aria-hidden="true"
    //         >
    //           <path
    //             d="M52.5 14.5C47.8 9.2 38.2 7.5 29.8 11.4C19.6 16.1 13.5 27.6 15.8 37.8C18.1 47.9 28.9 51.8 38.7 47.4C46.4 43.9 50.6 36.4 49.4 29.8C48.6 25.4 44.3 23.6 39.2 24.9C35.2 25.9 32.1 28.4 30.8 30.2M49.2 31.5C47.5 39.6 38.9 51.4 22.4 53.2C13.8 54.1 6.5 50.1 4.2 44.5"
    //             strokeWidth="3.2"
    //             {...stroke}
    //           />
    //           <path
    //             d="M58.4 34.8C64.2 33.4 70.1 29.6 70.8 25.4C71.3 22.3 68.4 20.6 64.9 21.8C60.6 23.3 57.6 28.5 58.9 33.5C60.2 38.3 65.4 40.4 70.9 38.4C75.1 36.9 78.4 32.8 80.5 28.5C82.4 24.6 83.2 21.4 83.6 20.5C84.2 22.8 84.9 25.1 87.8 25.1C90.4 25.1 92.2 23.2 93.4 21.2C91.2 25.6 88.9 32.2 90.4 36.2C91.5 39.1 95.1 39.8 98.4 37.6C101.6 35.4 103.8 30.8 104.5 27.5"
    //             strokeWidth="2.7"
    //             {...stroke}
    //           />
    //           <path
    //             d="M114.6 22.4C111.8 20.6 107.6 21.4 106.2 24.1C104.8 26.8 107.4 29.2 110.8 30.9C114.2 32.6 115.6 35.1 113.8 37.5C111.9 39.9 107.1 39.8 104.5 37.8C106.8 39.6 112.4 39.4 116.5 35.6C120.8 31.6 124.2 22.8 127.6 11.8C128.6 8.6 125.9 7.8 124.4 11.2C121.2 18.4 118.9 29.8 119.2 38.4C120.8 32.1 124.8 23.4 129.6 22.6C133.2 22.0 134.1 25.6 132.8 30.5C131.6 34.9 132.8 38.6 136.4 38.6C139.8 38.6 143.1 35.2 145.2 30.8"
    //             strokeWidth="2.7"
    //             {...stroke}
    //           />
    //           <path
    //             d="M161.2 25.4C159.4 21.8 154.6 20.6 150.4 22.9C145.8 25.4 143.9 31.6 146.1 35.9C148.1 39.8 153.4 39.9 157.2 35.8C159.6 33.2 161.1 29.2 161.8 25.8C160.8 30.5 160.4 35.8 162.8 38.1C165.1 40.3 170.2 38.4 174.5 32.8"
    //             strokeWidth="2.7"
    //             {...stroke}
    //           />
    //         </svg>
    //       </a>

    //       <nav className="hidden md:flex items-center gap-8">
    //         <a href="#categories" className="text-label-lg font-label text-text-primary hover:text-primary transition-colors duration-state-change">سوتین تک</a>
    //         <a href="#categories" className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change">سوتین ست</a>
    //         <a href="#by-cup" className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change">بر اساس کاپ</a>
    //         <a href="#value-strip" className="text-label-lg font-label text-text-secondary hover:text-primary transition-colors duration-state-change">راهنمای سایز</a>
    //       </nav>

    //       <div className="flex items-center gap-3">
    //         <button type="button" aria-label="جستجو" className="w-10 h-10 rounded-md text-text-primary hover:bg-surface-muted flex items-center justify-center transition-colors duration-state-change">
    //           <span className="material-symbols-outlined text-xl">search</span>
    //         </button>
    //         <button type="button" aria-label="حساب کاربری" className="w-10 h-10 rounded-md text-text-primary hover:bg-surface-muted flex items-center justify-center transition-colors duration-state-change">
    //           <span className="material-symbols-outlined text-xl">person</span>
    //         </button>
    //         <button type="button" aria-label="سبد خرید" className="relative w-10 h-10 rounded-md text-text-primary hover:bg-surface-muted flex items-center justify-center transition-colors duration-state-change">
    //           <span className="material-symbols-outlined text-xl">shopping_bag</span>
    //           <span className="absolute top-1.5 end-1.5 w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] font-label flex items-center justify-center tabular-nums">۲</span>
    //         </button>
    //       </div>
    //     </div>
    //   </header>

    //   <main className="flex-1">
    //     {/* Editorial Split Hero */}
    //     <section className="max-w-7xl mx-auto px-6 lg:px-8 py-14 lg:py-20">
    //       <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
    //         <div className="lg:col-span-5 space-y-8">
    //           <div className="space-y-4">
    //             <span className="inline-block px-3.5 py-1 rounded-full bg-soft-tint text-on-soft-tint text-caption font-caption">
    //               کالکشن پاییز و زمستان
    //             </span>
    //             <h1 className="text-display-lg font-display text-text-primary text-balance">
    //               دوخت ظریف، آرامشِ تمام‌روز
    //             </h1>
    //             <p className="text-body-md font-body text-text-secondary text-pretty max-w-prose">
    //               طراحی‌شده در کارگاه اختصاصی گرشا با الیاف ابریشم و پنبه تنفس‌پذیر؛ فرم‌دهی طبیعی و راحتی بی‌نقص برای هر سایز، بدون فشار اضافه.
    //             </p>
    //           </div>
    //           <div className="flex flex-wrap items-center gap-4">
    //             <a href="#featured" className="px-7 py-3.5 rounded-md bg-primary hover:bg-primary-hover text-on-primary text-label-lg font-label transition-colors duration-state-change">
    //               مشاهده کالکشن
    //             </a>
    //             <a href="#value-strip" className="px-6 py-3.5 rounded-md border border-border-subtle hover:border-primary text-text-primary text-label-lg font-label transition-colors duration-state-change">
    //               راهنمای انتخاب سایز
    //             </a>
    //           </div>
    //         </div>

    //         <div className="lg:col-span-7">
    //           <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-surface-muted border border-border-subtle">
    //             <img
    //               src="https://lh3.googleusercontent.com/aida/ALJJyrBNRBNFjC1A3GUskGaz7o-RiIr4qNo28DWDPk1ntskLzvHBaQCRqGyjDzuNAwjkaQDWdDMNqWR3HZgKxUGagJXydfkA3LQ4Ryl4JvD-dpx-YvUrw-gr4Ni2k7tyQnVCE1ju7DvAXkKI9IK6-JfOJtWhg_iP7v1gT8r2ndL31NUjevlfe37WeaHBdEYDmyyU2pc7Ut0C6CQsQSmF-nr3mA1bhU1sHQeh8DCO0ZC77ikxjzjNqcfd7pbfuI9O"
    //               alt="چیدمان استودیویی پارچه ابریشمی و توری گرشا"
    //               className="w-full h-full object-cover"
    //             />
    //           </div>
    //         </div>
    //       </div>
    //     </section>

    //     {/* Category Cards + Buy By Cup Strip */}
    //     <section id="categories" className="max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-12 border-t border-border-subtle">
    //       <div className="space-y-6">
    //         <div className="flex items-end justify-between gap-4">
    //           <h2 className="text-headline-md font-headline text-text-primary">کالکشن‌های اصلی</h2>
    //           <a href="#featured" className="text-label-lg font-label text-primary hover:text-primary-hover transition-colors duration-state-change">مشاهده همه</a>
    //         </div>

    //         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
    //           {categories.map((c) => (
    //             <a
    //               key={c.title}
    //               href="#featured"
    //               className="group bg-surface-card border border-border-subtle hover:border-primary rounded-lg p-4 space-y-4 transition-colors duration-state-change flex flex-col"
    //             >
    //               <div className="aspect-[4/3] w-full overflow-hidden rounded-md bg-surface-muted">
    //                 <img src={c.img} alt={c.alt} className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
    //               </div>
    //               <div className="flex items-center justify-between px-1 pb-1">
    //                 <div className="space-y-0.5">
    //                   <div className="text-headline-sm font-headline text-text-primary">{c.title}</div>
    //                   <div className="text-caption font-caption text-text-secondary">{c.desc}</div>
    //                 </div>
    //                 <span className="text-caption font-caption text-primary tabular-nums">{c.count}</span>
    //               </div>
    //             </a>
    //           ))}
    //         </div>
    //       </div>

    //       {/* Horizontal "خرید بر اساس کاپ" Strip */}
    //       <div id="by-cup" className="space-y-5 pt-4 border-t border-border-subtle">
    //         <h3 className="text-headline-sm font-headline text-text-primary">خرید بر اساس کاپ</h3>
    //         <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    //           {cups.map((cup) => (
    //             <a
    //               key={cup.label}
    //               href="#featured"
    //               className={
    //                 cup.highlight
    //                   ? "bg-soft-tint border border-primary rounded-lg p-5 flex items-center justify-between transition-colors duration-state-change"
    //                   : "bg-surface-card border border-border-subtle hover:border-primary rounded-lg p-5 flex items-center justify-between transition-colors duration-state-change"
    //               }
    //             >
    //               <div className="space-y-0.5">
    //                 <div className={`text-headline-sm font-headline ${cup.highlight ? "text-on-soft-tint" : "text-text-primary"}`}>{cup.label}</div>
    //                 <div className={`text-caption font-caption ${cup.highlight ? "text-on-soft-tint" : "text-text-secondary"}`}>{cup.desc}</div>
    //               </div>
    //               <span className={`material-symbols-outlined text-xl ${cup.highlight ? "text-on-soft-tint" : "text-primary"}`}>arrow_back</span>
    //             </a>
    //           ))}
    //         </div>
    //       </div>
    //     </section>

    //     {/* Featured Products Grid (3:4 Product Cards) */}
    //     <section id="featured" className="max-w-7xl mx-auto px-6 lg:px-8 py-12 space-y-8 border-t border-border-subtle">
    //       <div className="flex items-end justify-between gap-4">
    //         <div className="space-y-1">
    //           <h2 className="text-headline-md font-headline text-text-primary">محصولات برگزیده</h2>
    //           <p className="text-body-md font-body text-text-secondary">طراحی‌شده با کاپ ثابت و سایزبندی دقیق دور سینه</p>
    //         </div>
    //       </div>

    //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
    //         {products.map((p) => (
    //           <article
    //             key={p.name}
    //             className="bg-surface-card border border-border-subtle rounded-lg p-5 space-y-5 flex flex-col justify-between h-full"
    //           >
    //             <div className="space-y-5">
    //               <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-surface-muted border border-border-subtle">
    //                 <img src={p.img} alt={p.name} className="w-full h-full object-cover" />
    //                 <span className="absolute top-3 start-3 px-3 py-1 rounded-full bg-surface-card/95 border border-border-subtle text-caption font-caption text-text-primary">{p.badge}</span>
    //                 <button type="button" aria-label="افزودن به علاقه‌مندی" className="absolute top-3 end-3 w-9 h-9 rounded-full bg-surface-card/95 border border-border-subtle text-text-secondary hover:text-primary flex items-center justify-center transition-colors duration-state-change">
    //                   <span className="material-symbols-outlined text-lg">favorite</span>
    //                 </button>
    //               </div>
    //               <div className="space-y-3">
    //                 <div className="flex items-center justify-between">
    //                   <div className="flex items-center gap-2">
    //                     {p.swatches.map((s) => (
    //                       <span key={s} className={`w-4 h-4 rounded-full ${s}`} />
    //                     ))}
    //                   </div>
    //                   <span className="text-caption font-caption text-sage">موجود</span>
    //                 </div>
    //                 <div className="space-y-1">
    //                   <h3 className="text-headline-sm font-headline text-text-primary">{p.name}</h3>
    //                   <div className="text-price font-price text-text-primary tabular-nums">{p.price}</div>
    //                 </div>
    //               </div>
    //             </div>
    //             <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
    //               <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-snapppay-bg text-on-snapppay-bg text-caption font-caption tabular-nums">
    //                 <span className="material-symbols-outlined text-sm">credit_card</span>
    //                 <span>{p.installment}</span>
    //               </span>
    //               <button type="button" className="px-4 py-2 rounded-md bg-primary hover:bg-primary-hover text-on-primary text-caption font-caption transition-colors duration-state-change">
    //                 خرید سریع
    //               </button>
    //             </div>
    //           </article>
    //         ))}
    //       </div>
    //     </section>

    //     {/* Minimalist 3-Item Value Strip */}
    //     <section id="value-strip" className="max-w-7xl mx-auto px-6 lg:px-8 py-12 border-t border-border-subtle">
    //       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    //         <div className="bg-surface-card border border-border-subtle rounded-lg p-6 flex items-center gap-4">
    //           <span className="w-11 h-11 rounded-full bg-soft-tint text-primary flex items-center justify-center shrink-0">
    //             <span className="material-symbols-outlined text-xl">inventory_2</span>
    //           </span>
    //           <div className="space-y-0.5">
    //             <div className="text-label-lg font-label text-text-primary">بسته‌بندی محرمانه</div>
    //             <div className="text-caption font-caption text-text-secondary">ارسال در جعبه ساده بدون درج نام کالا</div>
    //           </div>
    //         </div>

    //         <div className="bg-snapppay-bg border border-border-subtle rounded-lg p-6 flex items-center gap-4">
    //           <span className="w-11 h-11 rounded-full bg-snapppay text-on-snapppay flex items-center justify-center shrink-0">
    //             <span className="material-symbols-outlined text-xl">payments</span>
    //           </span>
    //           <div className="space-y-0.5">
    //             <div className="text-label-lg font-label text-on-snapppay-bg">۴ قسط اسنپ‌پی</div>
    //             <div className="text-caption font-caption text-on-snapppay-bg">پرداخت اقساطی بدون کارمزد و ضامن</div>
    //           </div>
    //         </div>

    //         <div className="bg-surface-card border border-border-subtle rounded-lg p-6 flex items-center gap-4">
    //           <span className="w-11 h-11 rounded-full bg-sage text-on-sage flex items-center justify-center shrink-0">
    //             <span className="material-symbols-outlined text-xl">straighten</span>
    //           </span>
    //           <div className="space-y-0.5">
    //             <div className="text-label-lg font-label text-text-primary">راهنمای دقیق سایز</div>
    //             <div className="text-caption font-caption text-text-secondary">مشاوره اختصاصی انتخاب سایز کارگاهی</div>
    //           </div>
    //         </div>
    //       </div>
    //     </section>
    //   </main>

    //   {/* Clean Editorial Footer */}
    //   <footer className="border-t border-border-subtle bg-surface-card mt-12">
    //     <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
    //       <div className="md:col-span-5 flex items-center gap-4">
    //         <svg
    //           viewBox="0 0 120 120"
    //           className="h-14 w-auto shrink-0"
    //           fill="none"
    //           xmlns="http://www.w3.org/2000/svg"
    //           aria-hidden="true"
    //         >
    //           <path d="M58 22C47 22 40 30 41 40C41.5 45 43 49 43 52C40 53 38 56 39 59C40 62 43 63 45 62C46 66 49 71 54 73C58 74.5 62 73 64 69" strokeWidth="1.6" {...stroke} />
    //           <path d="M58 22C66 22 72 28 73 35C73.5 38 72 41 72 43C72 45 75.5 48.5 76 50C76.3 51 74 52 72.5 52.5C73.5 54 73.5 55.5 72 56.5C73 57.5 72.5 59 71 60C71.5 62 70 65.5 66 67.5C64 68.5 61 68.5 59 68" strokeWidth="1.6" {...stroke} />
    //           <path d="M41.5 35C35.5 33 29 36.5 29 42.5C29 48 34 51.5 40.5 49.5" strokeWidth="1.6" {...stroke} />
    //           <path d="M52 72.5C50 81 47 87 40 92C33 97 24 96 22 90C20 84.5 25.5 80 30.5 82.5C34.5 84.5 34 89.5 30 91" strokeWidth="1.5" {...stroke} />
    //           <path d="M64 68.5C65 78 70 86 78 91C86 96 95 94 96.5 88C98 82.5 92 78.5 87.5 81.5C84 84 85 88.5 88.5 89.5" strokeWidth="1.5" {...stroke} />
    //           <path d="M58 76C58 85 56 96 49 102C44 106 37 105 35 100.5" strokeWidth="1.5" {...stroke} />
    //           <path d="M58 82C62 88 68 97 75 101C80 104 86 102 87 98" strokeWidth="1.5" {...stroke} />
    //           <path d="M58 86C54 91 54 98 58 104C62 98 62 91 58 86Z" strokeWidth="1.4" {...stroke} />
    //         </svg>
    //         <div className="space-y-1">
    //           <div className="text-label-lg font-label text-text-primary">گرشا — هنر ظرافت و راحتی</div>
    //           <div className="text-caption font-caption text-text-secondary">تهران، خیابان فرشته • ۰۲۱-۲۲۰۰۴۵۶۰</div>
    //         </div>
    //       </div>

    //       <div className="md:col-span-4 flex flex-wrap items-center gap-6 text-label-lg font-label text-text-secondary">
    //         <a href="#" className="hover:text-primary transition-colors duration-state-change">قوانین و مقررات</a>
    //         <a href="#" className="hover:text-primary transition-colors duration-state-change">راهنمای سایز</a>
    //         <a href="#" className="hover:text-primary transition-colors duration-state-change">شرایط بازگشت کالا</a>
    //       </div>

    //       <div className="md:col-span-3 flex md:justify-end">
    //         <div className="px-4 py-3 rounded-lg bg-surface-canvas border border-border-subtle flex items-center gap-3">
    //           <span className="material-symbols-outlined text-2xl text-snapppay">verified_user</span>
    //           <div className="space-y-0.5">
    //             <div className="text-caption font-label text-text-primary">نماد اعتماد الکترونیکی</div>
    //             <div className="text-caption font-caption text-text-secondary">اینماد • خرید امن</div>
    //           </div>
    //         </div>
    //       </div>
    //     </div>
    //   </footer>
    // </div>
    <></>
  );
}
