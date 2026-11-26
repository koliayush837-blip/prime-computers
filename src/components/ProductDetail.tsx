"use client";
import { StoreImage } from "@/components/StoreImage";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ZoomIn,
  ZoomOut,
  ChevronLeft,
  ChevronRight,
  Cpu,
  HardDrive,
  MemoryStick,
  Monitor,
  Info,
  MessageCircle,
  Keyboard,
  ArrowRight,
} from "lucide-react";
import {
  type Product,
  products,
  getCategory,
  productName,
} from "@/data/products";
import { currency } from "@/data/store";
import { Breadcrumbs, Eyebrow, SectionTitle } from "./Shared";
import {
  Dialog,
  readLocalList,
  writeLocalList,
  useLocalList,
} from "./StoreProvider";
import {
  ProductCard,
  ProductWhatsApp,
  WishButton,
  Condition,
} from "./ProductCard";
function Gallery({ product }: { product: Product }) {
  const [view, setView] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [zoom, setZoom] = useState(false);
  const views = [
    { label: "Overview", src: product.image },
    {
      label: "Upper detail",
      src: product.image.replace(".webp", "-upper.webp"),
    },
    {
      label: "Lower detail",
      src: product.image.replace(".webp", "-lower.webp"),
    },
  ];
  const change = (direction: number) => {
    setView((v) => (v + direction + 3) % 3);
    setZoom(false);
  };
  useEffect(() => {
    if (!lightbox) return;
    const keys = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") change(1);
      if (e.key === "ArrowLeft") change(-1);
    };
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [lightbox]);
  return (
    <div className="gallery">
      <div className="gallery-stage">
        <span className="demo-badge">Illustrative image</span>
        <button
          type="button"
          className="gallery-open"
          aria-label="Enlarge product image"
          onClick={() => {
            setLightbox(true);
            setZoom(false);
          }}
        >
          <StoreImage
            key={view}
            src={views[view].src}
            alt={`${productName(product)} illustrative ${views[view].label.toLowerCase()}`}
            width="900"
            height="600"
          />
          <span className="zoom-hint">
            <ZoomIn size={16} />
          </span>
        </button>
        <div className="gallery-arrows">
          <button
            onClick={() => change(-1)}
            aria-label="Previous product image"
          >
            <ChevronLeft size={16} />
          </button>
          <span>{view + 1} / 3</span>
          <button onClick={() => change(1)} aria-label="Next product image">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
      <div className="gallery-thumbs">
        {views.map((v, i) => (
          <button
            key={v.src}
            onClick={() => setView(i)}
            aria-label={`Show ${v.label.toLowerCase()}`}
            aria-pressed={i === view}
            className={i === view ? "selected" : ""}
          >
            <StoreImage src={v.src} alt="" width="100" height="66" />
            <span>{v.label}</span>
          </button>
        ))}
      </div>
      <p className="fine-print">
        Illustrative photography and detail crops. Not a photograph of an
        available unit.
      </p>
      {lightbox && (
        <Dialog
          title={`${productName(product)} — image gallery`}
          className="lightbox"
          onClose={() => setLightbox(false)}
        >
          <button
            className={`lightbox-photo ${zoom ? "zoomed" : ""}`}
            aria-label={zoom ? "Zoom out" : "Zoom in"}
            onClick={() => setZoom(!zoom)}
          >
            <StoreImage
              src={views[view].src}
              alt={`Enlarged illustrative ${views[view].label.toLowerCase()}`}
              width="1000"
              height="667"
            />
            {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
          </button>
          <div className="lightbox-controls">
            <button
              className="icon-btn"
              onClick={() => change(-1)}
              aria-label="Previous gallery image"
            >
              <ChevronLeft size={19} />
            </button>
            <span>
              {views[view].label} · {view + 1} of 3 · Illustrative image
            </span>
            <button
              className="icon-btn"
              onClick={() => change(1)}
              aria-label="Next gallery image"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </Dialog>
      )}
    </div>
  );
}
export default function ProductDetail({ product: p }: { product: Product }) {
  const recent = useLocalList("prime-recent")
    .filter((slug) => slug !== p.slug)
    .map((slug) => products.find((item) => item.slug === slug)!)
    .filter(Boolean)
    .slice(0, 4);
  const cat = getCategory(p.category)!;
  useEffect(() => {
    const previous = readLocalList("prime-recent").filter(
      (slug) => slug !== p.slug,
    );
    writeLocalList("prime-recent", [p.slug, ...previous].slice(0, 8));
  }, [p.slug]);
  const related = [
    ...products.filter((v) => v.category === p.category && v.slug !== p.slug),
    ...products.filter((v) => v.category !== p.category),
  ].slice(0, 4);
  const rows = [
    ["Brand", p.brand],
    ["Model", p.model],
    ["Category", cat.name],
    ["Processor", p.processor],
    ["RAM", p.ram],
    ["Storage", p.storage],
    ["Display", p.display],
    ["Graphics", p.graphics],
    ["Operating system", p.os],
    ["Condition", p.condition],
    ["Accessories included", null],
  ];
  return (
    <>
      <div className="container detail-intro">
        <Breadcrumbs
          items={[
            { label: "Products", href: "/products" },
            { label: cat.name, href: `/categories/${cat.id}` },
            { label: productName(p) },
          ]}
        />
        <div className="detail-grid">
          <Gallery product={p} />
          <div className="detail-copy">
            <div className="detail-eyeline">
              <span className="micro-label">
                {p.brand.toUpperCase()} COLLECTION
              </span>
              <span className="sample-pill">Sample product</span>
            </div>
            <h1>{productName(p)}</h1>
            <div className="detail-category">
              <Condition value={p.condition} />
              <Link href={`/categories/${cat.id}`}>{cat.name}</Link>
            </div>
            <div className="detail-price">
              <strong>{currency(p.price)}</strong>
              <span>Illustrative price</span>
            </div>
            <p className="detail-description">{p.description}</p>
            <div className="spec-tiles">
              {p.processor ? (
                [
                  { Ico: Cpu, key: "Processor", value: p.processor },
                  { Ico: MemoryStick, key: "Memory", value: `${p.ram} RAM` },
                  { Ico: HardDrive, key: "Storage", value: p.storage },
                  {
                    Ico: Monitor,
                    key: "Display",
                    value: p.display || "Contact for details",
                  },
                ].map((s) => (
                  <div key={s.key}>
                    <s.Ico size={18} />
                    <span>
                      <small>{s.key}</small>
                      <strong>{s.value}</strong>
                    </span>
                  </div>
                ))
              ) : (
                <div>
                  <Keyboard size={20} />
                  <span>
                    <small>Accessory type</small>
                    <strong>Keyboard & mouse combo</strong>
                  </span>
                </div>
              )}
            </div>
            <div className="availability">
              <MessageCircle size={17} />
              <span>
                <strong>Enquire for availability</strong>
                <small>
                  Actual configuration, condition and price must be confirmed.
                </small>
              </span>
            </div>
            <div className="detail-actions">
              <ProductWhatsApp product={p} />
              <WishButton full product={p} />
            </div>
            <Link
              className="alternate-enquiry"
              href={`/contact?product=${encodeURIComponent(productName(p))}`}
            >
              Prefer a form? Leave an enquiry
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
      <section className="section detail-specifications">
        <div className="container spec-layout">
          <div>
            <Eyebrow>THE DETAILS</Eyebrow>
            <h2>Specifications</h2>
            <p>Configuration shown for this sample.</p>
            <div className="spec-notice">
              <Info size={18} />
              <p>
                Ask the store about the exact unit, included accessories,
                battery health and any applicable terms before purchasing.
              </p>
            </div>
          </div>
          <dl className="spec-table">
            {rows.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value || "Contact for details"}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="KEEP EXPLORING"
            title="Related Products"
            link="/products"
            linkText="All products"
          />
          <div className="product-grid">
            {related.map((v) => (
              <ProductCard product={v} key={v.slug} />
            ))}
          </div>
        </div>
      </section>
      {recent.length > 0 && (
        <section className="section">
          <div className="container">
            <SectionTitle
              eyebrow="YOUR BROWSING HISTORY"
              title="Recently Viewed"
            />
            <div className="product-grid">
              {recent.map((v) => (
                <ProductCard product={v} key={v.slug} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
