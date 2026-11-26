"use client";
import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { products } from "@/data/products";
import { useStore } from "./StoreProvider";
import { ProductCard } from "./ProductCard";
export default function Wishlist() {
  const { saved, ready } = useStore();
  const items = products.filter((p) => saved.includes(p.slug));
  return (
    <div className="container section wishlist-section">
      {!ready ? (
        <p role="status">Loading your saved products…</p>
      ) : items.length ? (
        <>
          <div className="wishlist-meta">
            <span>
              {items.length} saved {items.length === 1 ? "product" : "products"}
            </span>
            <Link className="text-link" href="/products">
              Continue exploring
              <ArrowRight size={15} />
            </Link>
          </div>
          <div className="product-grid">
            {items.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </>
      ) : (
        <div className="empty-state">
          <span className="large-icon">
            <Heart size={29} />
          </span>
          <h3>Your shortlist starts here.</h3>
          <p>
            Tap the heart on a product you like. Your saved samples stay
            together on this device, ready to compare or enquire about.
          </p>
          <Link href="/products" className="btn btn-primary">
            Explore Products
            <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
}
