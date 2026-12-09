import { formatNumber, formatPrice } from "@/lib/format";

export type TopProduct = {
  name: string;
  cup: string;
  size: string;
  sold: number;
  unitPrice: number;
};

export function TopProductsTable({ products }: { products: TopProduct[] }) {
  return (
    <section className="space-y-4 rounded-lg border border-border-subtle bg-surface-card p-4 lg:p-5">
      <h2 className="text-headline-sm text-text-primary">
        پرفروش‌ترین مدل‌ها و سایزها
      </h2>

      <div className="scrollbar-subtle overflow-x-auto">
        <table className="w-full min-w-[34rem] text-start">
          <caption className="sr-only">
            پرفروش‌ترین مدل‌ها و سایزها در این ماه
          </caption>
          <thead>
            <tr className="border-b border-border-subtle text-caption text-text-secondary">
              <th scope="col" className="py-3 text-start font-normal">نام مدل</th>
              <th scope="col" className="py-3 text-start font-normal">کاپ</th>
              <th scope="col" className="py-3 text-start font-normal">سایز پرفروش</th>
              <th scope="col" className="py-3 text-start font-normal">تعداد فروش</th>
              <th scope="col" className="py-3 text-start font-normal">درآمد ماه</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr
                key={product.name}
                className="border-b border-border-subtle last:border-0"
              >
                <th
                  scope="row"
                  className="py-3.5 text-start text-label-lg text-text-primary"
                >
                  {product.name}
                </th>
                <td className="py-3.5 text-body-md text-text-secondary">
                  کاپ {product.cup}
                </td>
                <td className="py-3.5 text-body-md text-text-secondary tabular-nums">
                  {formatNumber(Number(product.size))}
                </td>
                <td className="py-3.5 text-body-md text-text-secondary tabular-nums">
                  {formatNumber(product.sold)} عدد
                </td>
                <td className="py-3.5 text-label-lg text-text-primary tabular-nums">
                  {formatPrice(product.unitPrice * product.sold)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}