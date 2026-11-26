import { Suspense } from "react";
import { notFound } from "next/navigation";
import Catalogue from "@/components/Catalogue";
import { categories, getCategory } from "@/data/products";
import { pageMeta } from "@/lib/seo";
type Props = { params: Promise<{ category: string }> };
export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }));
}
export async function generateMetadata({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) return {};
  return pageMeta(c.name, c.intro, `/categories/${c.id}`, c.image);
}
export default async function CategoryPage({ params }: Props) {
  const c = getCategory((await params).category);
  if (!c) notFound();
  return (
    <Suspense>
      <Catalogue key={c.id} fixedCategory={c.id} />
    </Suspense>
  );
}
