import { notFound } from "next/navigation";
import { products, productName } from "@/data/products";
import { pageMeta } from "@/lib/seo";
import ProductDetail from "@/components/ProductDetail";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const product = products.find((v) => v.slug === slug);
  if (!product) return {};
  return pageMeta(
    `${productName(product)} — Sample Configuration`,
    `Explore the illustrative ${productName(product)} configuration. Compare specifications and enquire with Yogesh Computers in Kharadi, Pune.`,
    `/products/${slug}`,
    product.image,
  );
}
export default async function DetailPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((v) => v.slug === slug);
  if (!p) notFound();
  return <ProductDetail key={p.slug} product={p} />;
}
