import { Suspense } from "react";
import Catalogue from "@/components/Catalogue";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Explore Our Products",
  "Search and compare the Yogesh Computers sample catalogue. Filter by laptop category, brand, price, processor, RAM, storage and condition.",
  "/products",
);
export default function ProductsPage() {
  return (
    <Suspense>
      <Catalogue />
    </Suspense>
  );
}
