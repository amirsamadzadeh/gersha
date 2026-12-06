import Link from "next/link";

type Category = {
  title: string;
  slug: string;
  img: string;
};

const categories: Category[] = [
  {
    title: "فنردار",
    slug: "1",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBCg-KnyF4RPTu_ny98FwwyMkE31Nz5Zn05I3stV0t4BSIypmO9CIK1crdVhAHr5lzovZq1oloiMS-69PhDwCpZHCjM7dEHlfPaT42n79KsSOl9LLfJ-VMG2f1kUPrrX-i1YNeo8NYPA8qtzvvsJG-qPcQzEiJpjseEu8UO6NkpWG_jsGxAcZGbaL1kFnViIRrhyaePzplrAzfp6puQ8QPFHwWw2Fyi7vJvH-RbrgE1w5J-zBUxBQF0fIr_oQ",
  },
  {
    title: "بدون فنر",
    slug: "2",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrA5HDZSVeDnlqQCkq2jXoFf1qzY7NSh6XcB9wQ3BRxBgG_kDa51FQvV7CjsHfV4PkK1371gz5-jW08j89qr3zn34iL02KENQg4Yp3A8dv-eo6Of6IJ4bqOlkhd4M2b9Rib-k2vHTPlpDCswgP70rXa8Lz1L0obhUHjzbZqCMOOr9Du3JErM9finruroMWgk5g7EuvKN8gFhSr7s9lZDf38ths8httynhgS38oeZrR4t2wH3ihw1c_Igr3kw",
  },
  {
    title: "پرسی (بدون درز)",
    slug: "3",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrD1UcHuPF5lf5RuCWvo2_I4DGLDeFAwVM370KYZDhxetvg3vwTHeuiE84MXJFD7cFuMWs5HmcQYi19wHJpaWH-CnnbpjziusUnpv3z1I56MMHes7_BI-ap8c2ALDLuN-j679MeMH8yPzaD63nqBfz5J1-F1Pzl8_U1NL5nDvoYf04VVHlGeV_V-pazoG591-jX_L2TNdGWeNSJEXTxP9CkAZASusyDnzTwd3-Kip1jtyDz2AMQUJHFSK12Q",
  },
  {
    title: "اسفنجی",
    slug: "4",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrDRQt3hMma1kjfGZiyJN-LnciWtwlMfCAK5QJY3-p-xvuA-0GgQNCm64veAae-W7zxJVWGZShJ-yzlHi6DLjmtLbamXq6Q4nrfGd1-wLI4L9CksBUDcR6_5msWVpp-1MRhSAB5BcQ2_mUa6LFRye47XGbNlN7XU9D7mFPQWBYTpuu0z_33vX8X5JmNo0fGt49b_ddAV_g7BsDXw6LH6mYq9jrmaYoVdtTVKjhVITZvFcwQ1KuX32RI7c8Jurw",
  },
  {
    title: "توری و دانتل",
    slug: "5",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrBgPjM7HM8IpDjBDV6rjXPwdDcWWw4FArK40JFj7n0sOd0WOe69AvTcLvTEYK8ZRY4qVy4oYMGIQpVQH_yYFezi032eemUnPr-4JQhAqGA0NpqkHw0CYDsIVBtsJ_7gzWRJup0-Dw31cpuEOPWFI6-ZVqBKLM0f3MMOxWiZect4BddP1L0ohg_X2dkHBsHTapZ1T7WeX9q87DuAdfpPVOJt38-vasLWKSm4yoTqcRtVjgtp2L-Fmkri4r6Xb71q",
  },
  {
    title: "سوتین ست",
    slug: "6",
    img: "https://lh3.googleusercontent.com/aida/ALJJyrC9keYyvVn61DwSkLO8spQu_tVDHvAkRCuVIB-wyDB11APRvSNRF7n-R_2REa2tGHTfmqJxgbfYANHUCABToMFIB2MVWYqZnzzNjZADpyYBetVU1gMqtM-QACMyAhXkZXeGZ3mWKEKbfIPnH5pvRUAiuWBtsXol6ATmo02LYHxGHqqcldOFwmtiexpXQbS3r711ym3cN8fEmFpV7H5r5ykVKuMTv7A9rpaA1Ny4wu3q4HB428ZpPlYcRA",
  },
];

export const ProductCategories = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-6 mt-10">
      {/* caption */}
      <div className="flex items-end justify-between ">
        <h2 className="text-md font-bold sm:text-lg text-text-primary whitespace-nowrap">
          دسته‌بندی محصولات
        </h2>
        <Link
          href="/products"
          className="text-sm sm:text-md font-medium text-primary hover:text-primary-hover transition-colors duration-state-change whitespace-nowrap"
        >
          مشاهده همه محصولات
        </Link>
      </div>

      {/* categories boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products?category=${category.slug}`}
            className="group bg-surface-card border border-border-subtle hover:border-primary rounded-lg p-3 space-y-3 text-center transition-colors duration-state-change"
          >
            <div className="aspect-square w-full overflow-hidden rounded-md bg-surface-muted">
              <img
                src={category.img}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-surface-enter"
              />
            </div>
            <div className="text-label-lg font-headline text-text-primary">
              {category.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
