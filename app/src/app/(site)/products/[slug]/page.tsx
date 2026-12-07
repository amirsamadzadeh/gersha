import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CreditCard, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ProductAccordion } from "@/components/product/ProductAccordion";
import { ProductReviews } from "@/components/product/ProductReviews";
import { categories } from "@/data/categories";
import { getAllProductSlugs, getProductBySlug } from "@/data/product-detail";
import {
  INSTALLMENT_COUNT,
  formatNumber,
  formatPrice,
  installmentAmount,
} from "@/lib/format";

type PageProps = {
  params: Promise<{ slug: string }>;
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.description,
      locale: "fa_IR",
      type: "website",
      images: [product.images[0].src],
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.slug === product.categorySlug);
  const inStock =
    product.colors.some((c) => c.inStock) &&
    product.sizes.some((s) => s.inStock);

  const crumbs = [
    { title: "صفحه اصلی", href: "/" },
    { title: "محصولات", href: "/products" },
    ...(category
      ? [
          {
            title: category.title,
            href: `/products?category=${category.slug}`,
          },
        ]
      : []),
    { title: product.name },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.description,
        sku: product.sku,
        image: product.images.map((image) => image.src),
        brand: { "@type": "Brand", name: "گرشا" },
        offers: {
          "@type": "Offer",
          url: `${siteUrl}/products/${product.slug}`,
          priceCurrency: "IRR", // schema.org needs rial, 1 toman = 10 rial
          price: product.price * 10,
          availability: inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
        // only add rating when real reviews exist
        ...(product.reviews.length
          ? {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: (
                  product.reviews.reduce((s, r) => s + r.rating, 0) /
                  product.reviews.length
                ).toFixed(1),
                reviewCount: product.reviews.length,
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: crumb.title,
          ...(crumb.href ? { item: `${siteUrl}${crumb.href}` } : {}),
        })),
      },
    ],
  };

  return (
    <main className="container-page pt-4 lg:pt-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Breadcrumbs items={crumbs} />

      <div className="mt-4 grid gap-6 lg:mt-6 lg:grid-cols-12 lg:items-start lg:gap-10">
        {/* gallery */}
        <div className="lg:col-span-7">
          <ProductGallery images={product.images} badge={product.badge} />
        </div>

        {/* info */}
        <div className="space-y-5 lg:col-span-5">
          <header className="space-y-3">
            <h1 className="text-headline-sm text-text-primary text-balance lg:text-headline-md">
              {product.name}
            </h1>
            <p className="text-caption text-text-secondary">
              کد مدل:{" "}
              <span dir="ltr" className="inline-block">
                {product.sku}
              </span>
            </p>
            <ul className="flex flex-wrap gap-2">
              {product.attributes.map((attribute) => (
                <li
                  key={attribute.label}
                  className="rounded-md border border-border-subtle bg-surface-card px-3 py-1 text-caption text-text-secondary"
                >
                  {attribute.label}:{" "}
                  <span className="text-text-primary">{attribute.value}</span>
                </li>
              ))}
            </ul>
          </header>

          {/* price and stock (price is in the sticky bar on mobile) */}
          <div className="flex items-center justify-between gap-3">
            <p className="hidden text-headline-md text-text-primary tabular-nums lg:block">
              {formatPrice(product.price)}
            </p>
            <p
              className={`text-caption ${inStock ? "text-sage" : "text-danger"}`}
            >
              {inStock ? "موجود و آماده ارسال" : "ناموجود"}
            </p>
          </div>

          {/* installment */}
          <div className="flex items-center gap-3 rounded-lg bg-snapppay-bg p-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-snapppay text-on-snapppay">
              <CreditCard size={18} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="space-y-0.5">
              <p className="text-label-lg text-on-snapppay-bg">
                پرداخت در {formatNumber(INSTALLMENT_COUNT)} قسط بدون سود با
                اسنپ‌پی
              </p>
              <p className="text-caption text-on-snapppay-bg/80 tabular-nums">
                قسط اول امروز:{" "}
                {formatPrice(installmentAmount(product.price))}
              </p>
            </div>
          </div>

          <ProductPurchase
            product={{
            productId: product.id,
            slug: product.slug,
            name: product.name,
            img: product.images[0].src,
            price: product.price,
            cup: product.cup,
            type: product.type,
            }}
            colors={product.colors}
            sizes={product.sizes}
            maxQty={product.maxQty}
            />

          {/* shipping note */}
          <div className="flex items-start gap-3 rounded-lg border border-border-subtle bg-surface-card p-3.5">
            <ShieldCheck
              size={20}
              strokeWidth={1.75}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-primary"
            />
            <p className="text-caption text-text-secondary">
              {product.shippingNote}
            </p>
          </div>

          <div className="border-t border-border-subtle">
            <ProductAccordion title="مشخصات پارچه و دوخت" defaultOpen>
              <p className="mb-3 text-body-md text-text-secondary">
                {product.description}
              </p>
              <ul className="list-disc space-y-1.5 ps-5 text-body-md text-text-secondary marker:text-primary">
                {product.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
            </ProductAccordion>

            <ProductAccordion title="نحوه شست‌وشو و نگهداری">
              <ul className="list-disc space-y-1.5 ps-5 text-body-md text-text-secondary marker:text-primary">
                {product.care.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ProductAccordion>
          </div>
        </div>
      </div>

      <ProductReviews reviews={product.reviews} />
    </main>
  );
}