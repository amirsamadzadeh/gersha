import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { getAllProductSlugs } from "@/data/product-detail";
import { legalUpdatedAt } from "@/data/legal";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const url = (path: string) => `${baseUrl}${path}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const productSlugs = await getAllProductSlugs();

  const staticPages = [
    "/",
    "/products",
    "/size-guide",
    "/faq",
    "/about-us",
    "/contact-us",
  ].map((path) => ({ url: url(path) }));

  // legal pages have a real last edit date
  const legalPages = ["/return-policy", "/terms", "/privacy"].map((path) => ({
    url: url(path),
    lastModified: legalUpdatedAt,
  }));

  const categoryPages = categories.map((category) => ({
    url: url(`/products?category=${category.slug}`),
  }));

  const productPages = productSlugs.map((slug) => ({
    url: url(`/products/${slug}`),
  }));

  return [...staticPages, ...legalPages, ...categoryPages, ...productPages];
}