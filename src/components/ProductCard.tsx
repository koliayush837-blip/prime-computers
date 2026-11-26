"use client";
import { StoreImage } from "@/components/StoreImage";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Cpu,
  HardDrive,
  MemoryStick,
  Keyboard,
} from "lucide-react";
import { type Product, productName, getCategory } from "@/data/products";
import { currency, whatsappUrl } from "@/data/store";
import { useStore } from "./StoreProvider";
import { WhatsAppIcon } from "./Shared";
export function ProductWhatsApp({
  product,
  compact = false,
}: {
  product: Product;
  compact?: boolean;
}) {
  const { origin } = useStore();
  const name = productName(product);
  const link = whatsappUrl(
    `Hello Yogesh Computers, I am interested in ${name}. Please share availability and more details.\n${origin}/products/${product.slug}`,
  );
  return (
    <a
      className={compact ? "product-chat" : "btn btn-primary"}
      aria-label={`Enquire on WhatsApp about ${name}`}
      title={`Enquire about ${name}`}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
    >
      <WhatsAppIcon size={compact ? 19 : 20} />
      {!compact && "Enquire on WhatsApp"}
    </a>
  );
}
export function WishButton({
  product,
  full = false,
}: {
  product: Product;
  full?: boolean;
}) {
  const { saved, toggle } = useStore();
  const active = saved.includes(product.slug);
  return (
    <button
      type="button"
      className={`${full ? "btn btn-white" : "card-wish"} ${active ? "is-saved" : ""}`}
      aria-pressed={active}
      aria-label={`${active ? "Remove" : "Save"} ${productName(product)} ${active ? "from" : "to"} wishlist`}
      onClick={() => toggle(product.slug)}
    >
      <Heart size={full ? 18 : 16} fill={active ? "currentColor" : "none"} />
      {full && (active ? "Saved to wishlist" : "Save to wishlist")}
    </button>
  );
}
export function Condition({ value }: { value: Product["condition"] }) {
  return (
    <span className={`condition condition-${value.toLowerCase()}`}>
      <i />
      {value}
    </span>
  );
}
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <article className="product-card">
      <div className="product-picture">
        <Link
          href={`/products/${p.slug}`}
          aria-label={`View ${productName(p)}`}
        >
          <StoreImage
            src={p.image}
            width="600"
            height="400"
            alt={`Illustrative ${getCategory(p.category)?.name.toLowerCase()} visual for ${productName(p)}`}
            loading="lazy"
          />
        </Link>
        <span className="demo-badge">Sample product</span>
        <WishButton product={p} />
      </div>
      <div className="product-card-body">
        <div className="product-overline">
          <span>{p.brand}</span>
          <Condition value={p.condition} />
        </div>
        <Link href={`/products/${p.slug}`} className="product-title">
          <h3>{p.model}</h3>
        </Link>
        <p className="product-category">{getCategory(p.category)?.name}</p>
        <div className="product-specs">
          {p.processor ? (
            <>
              <span>
                <Cpu size={14} />
                {p.processor}
              </span>
              <div>
                <span>
                  <MemoryStick size={14} />
                  {p.ram} RAM
                </span>
                <span>
                  <HardDrive size={13} />
                  {p.storage}
                </span>
              </div>
            </>
          ) : (
            <>
              <span>
                <Keyboard size={14} />
                Wireless keyboard and mouse
              </span>
              <span>Compatibility: enquire for details</span>
            </>
          )}
        </div>
        <div className="price-line">
          <strong>{currency(p.price)}</strong>
          <small>Demo price</small>
        </div>
        <div className="product-actions">
          <Link href={`/products/${p.slug}`}>
            View details
            <ArrowRight size={15} />
          </Link>
          <ProductWhatsApp product={p} compact />
        </div>
      </div>
    </article>
  );
}
