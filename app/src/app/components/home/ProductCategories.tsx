import Link from "next/link";
import { categories } from "@/data/categories";



export const ProductCategories = () => {
  return (
    <div className="container-page space-y-6 mt-10">
      {/* caption */}
      <div className="flex items-end justify-between ">
        <h2 className="text-headline-sm font-headline text-text-primary whitespace-nowrap">
          دسته‌بندی محصولات
        </h2>
        <Link
          href="/products"
          className="text-label-lg font-label text-primary hover:text-primary-hover transition-colors duration-state-change whitespace-nowrap"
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
