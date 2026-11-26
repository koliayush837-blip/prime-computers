"use client";
import { StoreImage } from "@/components/StoreImage";
import { useState, useEffect, useRef, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  MapPin,
  Phone,
  ArrowUpRight,
  Search,
  Heart,
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  Laptop,
  Monitor,
  Headphones,
  RefreshCw,
  SlidersHorizontal,
} from "lucide-react";
import { Logo, WhatsAppIcon } from "./Shared";
import { Dialog, useStore } from "./StoreProvider";
import {
  categories,
  matchesProduct,
  products,
  productName,
} from "@/data/products";
import { store, whatsappUrl, currency } from "@/data/store";

function ProductSearch({ close }: { close: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const results = products.filter((p) => matchesProduct(p, query)).slice(0, 5);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    close();
    router.push(
      `/products${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`,
    );
  };
  return (
    <Dialog
      title="Search our catalogue"
      onClose={close}
      className="search-dialog"
    >
      <form className="search-field large" onSubmit={submit}>
        <Search size={21} />
        <input
          autoFocus
          aria-label="Search products"
          placeholder="Search a model, brand or processor…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </form>
      <div className="search-subtitle">
        {query ? "MATCHING PRODUCTS" : "EXPLORE SAMPLE PRODUCTS"}
      </div>
      <div className="search-results">
        {results.map((p) => (
          <Link href={`/products/${p.slug}`} onClick={close} key={p.slug}>
            <StoreImage src={p.image} alt="" width="76" height="51" />
            <span>
              <strong>{productName(p)}</strong>
              <small>
                {p.processor || "Computer accessory"} · {p.condition}
              </small>
            </span>
            <span className="search-price">
              {currency(p.price)}
              <small>Demo price</small>
            </span>
            <ArrowUpRight size={15} />
          </Link>
        ))}
        {!results.length && (
          <div className="search-none">
            <Search size={26} />
            <h3>No matching products</h3>
            <p>Try a different model or processor, or ask the store.</p>
            <a
              className="text-link"
              href={whatsappUrl(
                `Hello Yogesh Computers, I am looking for ${query}. Could you share some options?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire about this product <ArrowUpRight size={14} />
            </a>
          </div>
        )}
      </div>
      <Link
        className="search-all"
        onClick={close}
        href={`/products${query ? `?q=${encodeURIComponent(query)}` : ""}`}
      >
        View {query ? "all search results" : "the full catalogue"}
        <ArrowRight size={16} />
      </Link>
    </Dialog>
  );
}
export default function Header() {
  const pathname = usePathname();
  const { saved } = useStore();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node))
        setMenu(false);
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenu(false);
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSearch((v) => !v);
        setMenu(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", keys);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", keys);
    };
  }, []);
  const closeAll = () => {
    setMenu(false);
    setMobile(false);
    setSearch(false);
  };
  const nav = [
    ["Home", "/"],
    ["Desktops", "/categories/desktop-computers"],
    ["Accessories", "/categories/computer-accessories"],
    ["Services", "/services"],
    ["About Us", "/about"],
  ];
  const navLink = ([label, href]: string[]) => (
    <Link
      onClick={closeAll}
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      className={`nav-link ${pathname === href ? "active" : ""}`}
    >
      {label}
    </Link>
  );
  const icons = [RefreshCw, Laptop, Monitor, Headphones];
  return (
    <>
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>
            <MapPin size={13} />
            Your local computer store in <b>Kharadi, Pune</b>
          </span>
          <div>
            <a href={`tel:${store.phoneInternational}`}>
              <Phone size={12} />
              {store.phone}
            </a>
            <i />
            <a href={store.maps} target="_blank" rel="noopener noreferrer">
              Visit our store
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="container navbar" ref={navRef}>
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLink(nav[0])}
            <button
              type="button"
              aria-expanded={menu}
              aria-controls="shop-menu"
              className={`nav-link laptop-nav ${pathname.includes("laptops") || menu ? "active" : ""}`}
              onClick={() => setMenu(!menu)}
            >
              Laptops
              <ChevronDown size={13} className={menu ? "rotate" : ""} />
            </button>
            {nav.slice(1).map(navLink)}
          </nav>
          <div className="nav-actions">
            <button
              className="icon-btn"
              onClick={() => {
                setMenu(false);
                setSearch(true);
              }}
              aria-label="Search catalogue"
            >
              <Search size={21} />
            </button>
            <Link
              className="icon-btn wish-nav"
              onClick={closeAll}
              href="/wishlist"
              aria-label={`Wishlist, ${saved.length} saved products`}
            >
              <Heart size={21} />
              {saved.length > 0 && <b>{saved.length}</b>}
            </Link>
            <span className="nav-divider" />
            <a
              href={whatsappUrl()}
              className="btn btn-primary nav-contact"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={18} />
              WhatsApp
            </a>
            <button
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobile(true)}
              aria-label="Open navigation menu"
            >
              <Menu size={24} />
            </button>
          </div>
          {menu && (
            <div id="shop-menu" className="mega-menu">
              <div className="mega-intro">
                <div className="micro-label">THE COMPUTER COLLECTION</div>
                <h3>Find your next setup.</h3>
                <StoreImage
                  src="/images/new-laptop.webp"
                  alt="Illustrative silver laptop"
                  width="220"
                  height="140"
                />
                <Link href="/products" onClick={closeAll} className="text-link">
                  All products
                  <ArrowRight size={15} />
                </Link>
              </div>
              <div className="mega-links">
                {categories.map((c, i) => {
                  const Ico = icons[i];
                  return (
                    <Link
                      onClick={closeAll}
                      href={`/categories/${c.id}`}
                      key={c.id}
                    >
                      <span className="icon-tile">
                        <Ico size={20} />
                      </span>
                      <span>
                        <strong>{c.name}</strong>
                        <small>{c.description}</small>
                      </span>
                      <ArrowRight size={14} />
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </header>
      {search && <ProductSearch close={() => setSearch(false)} />}
      {mobile && (
        <Dialog
          title="Explore Yogesh Computers"
          onClose={() => setMobile(false)}
          className="mobile-dialog"
        >
          <div className="mobile-links">
            <Link href="/" onClick={closeAll}>
              Home
              <ArrowRight size={15} />
            </Link>
            <Link href="/products" onClick={closeAll}>
              All Products
              <SlidersHorizontal size={16} />
            </Link>
            {categories.map((c) => (
              <Link
                className="mobile-sub"
                key={c.id}
                href={`/categories/${c.id}`}
                onClick={closeAll}
              >
                {c.name}
                <ArrowRight size={14} />
              </Link>
            ))}
            {[
              ["Services", "/services"],
              ["About Us", "/about"],
              ["Contact Us", "/contact"],
              ["Wishlist", "/wishlist"],
              ["FAQ", "/faq"],
            ].map(([label, href]) => (
              <Link href={href} key={href} onClick={closeAll}>
                {label}
                <ArrowRight size={15} />
              </Link>
            ))}
          </div>
          <a
            href={whatsappUrl()}
            className="btn btn-primary full-width"
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            Contact on WhatsApp
          </a>
        </Dialog>
      )}
    </>
  );
}
