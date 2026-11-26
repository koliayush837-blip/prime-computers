import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { siteOrigin } from "@/lib/seo";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const origin = await siteOrigin();
  return [
    "/",
    "/products",
    ...categories.map((c) => `/categories/${c.id}`),
    ...products.map((p) => `/products/${p.slug}`),
    "/services",
    "/about",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ].map((path) => ({
    url: origin + (path === "/" ? "/" : path),
    priority: path === "/" ? 1 : path.startsWith("/products/") ? 0.6 : 0.8,
  }));
}
