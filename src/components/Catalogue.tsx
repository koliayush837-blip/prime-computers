"use client";
import { StoreImage } from "@/components/StoreImage";
import { useState, useSyncExternalStore } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  SlidersHorizontal,
  Search,
  X,
  ChevronDown,
  RotateCcw,
  Info,
  SearchX,
  ArrowDown,
  ArrowUpRight,
} from "lucide-react";
import {
  categories,
  products,
  matchesProduct,
  getCategory,
  type CategoryId,
} from "@/data/products";
import { currency, whatsappUrl } from "@/data/store";
import { ProductCard } from "./ProductCard";
import { Dialog } from "./StoreProvider";
import { WhatsAppIcon, Breadcrumbs, Eyebrow } from "./Shared";

function subscribeToFilters(callback: () => void) {
  window.addEventListener("prime-filter-change", callback);
  window.addEventListener("popstate", callback);
  return () => {
    window.removeEventListener("prime-filter-change", callback);
    window.removeEventListener("popstate", callback);
  };
}
export default function Catalogue({
  fixedCategory,
}: {
  fixedCategory?: CategoryId;
}) {
  const initialParams = useSearchParams();
  const queryString = useSyncExternalStore(
    subscribeToFilters,
    () => window.location.search,
    () => initialParams.toString(),
  );
  const params = new URLSearchParams(queryString);
  const pathname = usePathname();
  const [limit, setLimit] = useState(6);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const get = (key: string) => params.get(key) || "";
  const q = get("q"),
    category = fixedCategory || get("category"),
    brand = get("brand"),
    ram = get("ram"),
    storage = get("storage"),
    processor = get("processor"),
    condition = get("condition"),
    min = get("min"),
    max = get("max"),
    sort = get("sort") || "newest";
  const chosenBrands = brand.split(",").filter(Boolean);
  const cat = getCategory(fixedCategory || "");
  const set = (key: string, value: string) => {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    setLimit(6);
    window.history.replaceState(
      null,
      "",
      `${pathname}${next.size ? "?" + next.toString() : ""}`,
    );
    window.dispatchEvent(new Event("prime-filter-change"));
  };
  const clear = () => {
    window.history.replaceState(null, "", pathname);
    window.dispatchEvent(new Event("prime-filter-change"));
    setLimit(6);
  };
  const results = products
    .filter(
      (p) =>
        matchesProduct(p, q) &&
        (!category ||
          (category === "laptops"
            ? p.category.endsWith("laptops")
            : p.category === category)) &&
        (!chosenBrands.length || chosenBrands.includes(p.brand)) &&
        (!ram || p.ram === ram) &&
        (!storage || p.storage === storage) &&
        (!processor || p.processor?.includes(processor)) &&
        (!condition || p.condition === condition) &&
        (!min || p.price >= Number(min)) &&
        (!max || p.price <= Number(max)),
    )
    .sort((a, b) =>
      sort === "price-asc"
        ? a.price - b.price
        : sort === "price-desc"
          ? b.price - a.price
          : b.sequence - a.sequence,
    );
  const allBrands = Array.from(
    new Set([...products.map((p) => p.brand), ...chosenBrands]),
  ).sort();
  const active = [
    ["q", q],
    ["category", fixedCategory ? "" : category],
    ["brand", brand],
    ["ram", ram],
    ["storage", storage],
    ["processor", processor],
    ["condition", condition],
    ["min", min],
    ["max", max],
  ].filter(([, v]) => Boolean(v));
  const filterPanel = (prefix: string) => (
    <div className="filter-content">
      <div className="filter-title">
        <h2>
          <SlidersHorizontal size={16} />
          Filters
        </h2>
        {active.length > 0 && (
          <button type="button" onClick={clear}>
            Clear all
          </button>
        )}
      </div>
      <div className="filter-group">
        <h3>Category</h3>
        <div className="filter-categories">
          {fixedCategory ? (
            <>
              <Link href="/products">
                All products <span>{products.length}</span>
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/categories/${c.id}`}
                  className={category === c.id ? "selected" : ""}
                >
                  {c.name}
                  <span>
                    {products.filter((p) => p.category === c.id).length}
                  </span>
                </Link>
              ))}
            </>
          ) : (
            <>
              <button
                className={!category ? "selected" : ""}
                onClick={() => set("category", "")}
              >
                All products<span>{products.length}</span>
              </button>
              {category === "laptops" && (
                <button
                  className="selected"
                  onClick={() => set("category", "laptops")}
                >
                  All laptops
                  <span>
                    {
                      products.filter((p) => p.category.endsWith("laptops"))
                        .length
                    }
                  </span>
                </button>
              )}
              {categories.map((c) => (
                <button
                  key={c.id}
                  className={category === c.id ? "selected" : ""}
                  onClick={() => set("category", c.id)}
                >
                  {c.name}
                  <span>
                    {products.filter((p) => p.category === c.id).length}
                  </span>
                </button>
              ))}
            </>
          )}
        </div>
      </div>
      <details className="filter-group" open>
        <summary>
          Brand
          <ChevronDown size={14} />
        </summary>
        <div className="check-list">
          {allBrands.map((b) => (
            <label key={b}>
              <input
                type="checkbox"
                checked={chosenBrands.includes(b)}
                onChange={() =>
                  set(
                    "brand",
                    (chosenBrands.includes(b)
                      ? chosenBrands.filter((v) => v !== b)
                      : [...chosenBrands, b]
                    ).join(","),
                  )
                }
              />
              {b}
            </label>
          ))}
        </div>
      </details>
      <div className="filter-group">
        <h3>Price range</h3>
        <div className="price-inputs">
          <label>
            Min ₹
            <input
              type="number"
              min="0"
              max="1000000"
              step="1"
              aria-label={`${prefix} minimum price`}
              value={min}
              placeholder="0"
              onChange={(e) => set("min", e.target.value)}
            />
          </label>
          <span>–</span>
          <label>
            Max ₹
            <input
              type="number"
              min="0"
              max="1000000"
              step="1"
              aria-label={`${prefix} maximum price`}
              value={max}
              placeholder="50,000"
              onChange={(e) => set("max", e.target.value)}
            />
          </label>
        </div>
        <input
          className="price-range"
          type="range"
          aria-label={`${prefix} maximum price slider`}
          min="0"
          max="50000"
          step="500"
          value={max ? Math.min(Number(max), 50000) : 50000}
          onChange={(e) =>
            set("max", e.target.value === "50000" ? "" : e.target.value)
          }
        />
        <div className="range-ends">
          <span>₹0</span>
          <span>₹50,000+</span>
        </div>
      </div>
      <div className="filter-group filter-selects">
        {[
          { key: "ram", label: "RAM", val: ram, options: ["8 GB", "16 GB"] },
          {
            key: "storage",
            label: "Storage",
            val: storage,
            options: ["256 GB SSD", "512 GB SSD"],
          },
          {
            key: "processor",
            label: "Processor",
            val: processor,
            options: ["Intel Core i3", "Intel Core i5", "AMD Ryzen 5"],
          },
          {
            key: "condition",
            label: "Condition",
            val: condition,
            options: ["New", "Refurbished", "Used"],
          },
        ].map((f) => (
          <label key={f.key} htmlFor={`${prefix}-${f.key}`}>
            {f.label}
            <select
              id={`${prefix}-${f.key}`}
              aria-label={f.label}
              value={f.val}
              onChange={(e) => set(f.key, e.target.value)}
            >
              <option value="">All {f.label.toLowerCase()} options</option>
              {f.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      {active.length > 0 && (
        <button className="reset-filters" onClick={clear}>
          <RotateCcw size={13} />
          Reset all filters
        </button>
      )}
    </div>
  );
  const title = cat?.name || "Explore Our Products";
  const stockMessage = `Hello Yogesh Computers, I would like to enquire about current ${cat?.name.toLowerCase() || "product"} options${q ? ` matching ${q}` : ""}${brand ? ` from ${brand}` : ""}. Please share availability and pricing.`;
  return (
    <>
      <section
        className={`page-heading catalogue-heading ${cat ? "has-category" : ""}`}
      >
        <div className="container">
          <Breadcrumbs
            items={
              cat
                ? [
                    { label: "All Products", href: "/products" },
                    { label: cat.name },
                  ]
                : [{ label: "All Products" }]
            }
          />
          <div className="catalogue-heading-inner">
            <div>
              <Eyebrow>
                {cat ? "THE CATEGORY COLLECTION" : "THE YOGESH CATALOGUE"}
              </Eyebrow>
              <h1>{title}</h1>
              <p>
                {cat?.intro ||
                  "Explore laptops, desktops and accessories. Compare the details and find a setup that fits your needs."}
              </p>
            </div>
            {cat && (
              <StoreImage
                className="catalogue-hero-photo"
                src={cat.image}
                alt={`${cat.name} illustration`}
                width="260"
                height="150"
              />
            )}
          </div>
        </div>
      </section>
      <section className="catalogue-section">
        <div className="container">
          <div className="inventory-note">
            <Info size={17} />
            <p>
              <strong>Sample catalogue.</strong> Products, prices and images are
              illustrative. Please enquire for actual availability.
            </p>
            <a
              href={whatsappUrl(stockMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ask the store
              <ArrowUpRight size={13} />
            </a>
          </div>
          <div className="catalogue-layout">
            <aside className="filter-sidebar" aria-label="Product filters">
              {filterPanel("desktop")}
            </aside>
            <div className="catalogue-results">
              <div className="catalogue-toolbar">
                <div className="search-field">
                  <Search size={17} />
                  <input
                    aria-label="Search sample products"
                    placeholder="Search products, brands or processors…"
                    value={q}
                    onChange={(e) => set("q", e.target.value)}
                  />
                  {q && (
                    <button
                      className="icon-btn"
                      aria-label="Clear product search"
                      onClick={() => set("q", "")}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
                <button
                  className="btn btn-white mobile-filter"
                  onClick={() => setFiltersOpen(true)}
                >
                  <SlidersHorizontal size={15} />
                  Filters{active.length ? ` (${active.length})` : ""}
                </button>
              </div>
              <div className="results-meta">
                <span role="status">
                  <b>{results.length}</b> sample{" "}
                  {results.length === 1 ? "product" : "products"}
                </span>
                <label>
                  Sort by:
                  <select
                    aria-label="Sort products"
                    value={sort}
                    onChange={(e) => set("sort", e.target.value)}
                  >
                    <option value="newest">Newest first</option>
                    <option value="price-asc">Price: low to high</option>
                    <option value="price-desc">Price: high to low</option>
                  </select>
                </label>
              </div>
              {active.length > 0 && (
                <div className="active-filters">
                  {active.map(([key, value]) => (
                    <button
                      key={key}
                      onClick={() => set(key, "")}
                      aria-label={`Remove ${key} filter`}
                    >
                      {key === "category"
                        ? getCategory(value)?.name || "All laptops"
                        : key === "min"
                          ? `From ${currency(Number(value))}`
                          : key === "max"
                            ? `Up to ${currency(Number(value))}`
                            : key === "q"
                              ? `“${value}”`
                              : value}
                      <X size={11} />
                    </button>
                  ))}
                  <button className="clear-all" onClick={clear}>
                    Clear all
                  </button>
                </div>
              )}
              {results.length ? (
                <>
                  <div className="product-grid catalogue-grid">
                    {results.slice(0, limit).map((p) => (
                      <ProductCard product={p} key={p.slug} />
                    ))}
                  </div>
                  <div className="load-more">
                    <p>
                      Showing {Math.min(limit, results.length)} of{" "}
                      {results.length} sample products
                    </p>
                    {limit < results.length && (
                      <button
                        className="btn btn-white"
                        onClick={() => setLimit((v) => v + 6)}
                      >
                        Load more products
                        <ArrowDown size={15} />
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <div className="empty-state">
                  <span className="large-icon">
                    <SearchX size={27} />
                  </span>
                  <h3>No matching sample products</h3>
                  <p>
                    {min && max && Number(min) > Number(max)
                      ? "The minimum price is above the maximum. Adjust your price range to see matching samples."
                      : "Try a different search or filter. Looking for a particular configuration? Ask the store about current options."}
                  </p>
                  <div className="button-row">
                    <button className="btn btn-white" onClick={clear}>
                      Clear all filters
                    </button>
                    <a
                      className="btn btn-primary"
                      href={whatsappUrl(stockMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <WhatsAppIcon />
                      Ask the store
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {filtersOpen && (
        <Dialog
          title="Filter products"
          onClose={() => setFiltersOpen(false)}
          className="filter-dialog"
        >
          {filterPanel("mobile")}
          <button
            className="btn btn-primary full-width"
            onClick={() => setFiltersOpen(false)}
          >
            Show {results.length} matching{" "}
            {results.length === 1 ? "product" : "products"}
          </button>
        </Dialog>
      )}
    </>
  );
}
