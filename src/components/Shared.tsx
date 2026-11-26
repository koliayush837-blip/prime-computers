import { StoreImage } from "@/components/StoreImage";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Plus,
  Laptop,
  Monitor,
  MemoryStick,
  HardDrive,
  AppWindow,
  MousePointer2,
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";
import { categories } from "@/data/products";
import { faqs, store, whatsappUrl } from "@/data/store";
import type { ReactNode } from "react";

export function WhatsAppIcon({
  size = 19,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M20.8 11.8a8.8 8.8 0 0 1-13.1 7.7L3 20.8l1.3-4.6A8.8 8.8 0 1 1 20.8 11.8Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 7.2c-.3-.1-.6 0-.8.3-.4.4-.7 1.1-.5 2.1.5 2.7 4 6.1 6.5 6.5 1 .1 1.8-.4 2.1-.9.2-.3.3-.9.2-1.2l-2.3-1.1c-.2-.1-.4 0-.5.2l-.8 1c-1.5-.6-2.8-1.8-3.5-3.2l.7-.9c.2-.2.2-.4.1-.6l-1-2.2Z"
        fill="currentColor"
      />
    </svg>
  );
}
export function Logo() {
  return (
    <Link className="brand" href="/" aria-label="Prime Computers home">
      <svg
        className="brand-mark"
        width="50"
        height="37"
        viewBox="0 0 100 74"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="prime-logo-grad"
            x1="0"
            y1="6"
            x2="0"
            y2="68"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#2AB8DA" />
            <stop offset="52%" stopColor="#4582B6" />
            <stop offset="100%" stopColor="#573386" />
          </linearGradient>
        </defs>
        <path
          fill="url(#prime-logo-grad)"
          fillRule="evenodd"
          d="M16 6h68a6 6 0 0 1 6 6v46H10V12a6 6 0 0 1 6-6Zm0 6v40h68V12H16Z"
        />
        <path
          fill="#573386"
          d="M4 57h92a2 2 0 0 1 2 2v2a7 7 0 0 1-7 7H9a7 7 0 0 1-7-7v-2a2 2 0 0 1 2-2Z"
        />
        <circle cx="18" cy="62.5" r="2.2" fill="#fff" />
        <circle cx="26" cy="62.5" r="2.2" fill="#fff" />
        <path
          fill="url(#prime-logo-grad)"
          d="M36 18h17c6.8 0 11.2 4.3 11.2 10.6 0 5.3-3.1 9.3-8 10.4v-6.1c1.3-.8 2-2.2 2-4.3 0-2.8-1.8-4.6-5.2-4.6H42v26h-6V18Z"
        />
        <path
          fill="url(#prime-logo-grad)"
          d="M45.5 27.5h6V44H64v6H45.5V27.5Z"
        />
      </svg>
      <span className="brand-words">
        <strong>PRIME</strong>
        <span>COMPUTERS</span>
      </span>
    </Link>
  );
}
export function GoogleMark() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285f4"
        d="M22.6 12.2c0-.7-.1-1.4-.2-2.1H12v4h6c-.3 1.4-1.1 2.5-2.3 3.3v2.7h3.5c2.1-1.9 3.4-4.7 3.4-7.9Z"
      />
      <path
        fill="#34a853"
        d="M12 23c3 0 5.4-1 7.2-2.9l-3.5-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.4-2-6.3-4.6H2.1v2.8A11 11 0 0 0 12 23Z"
      />
      <path
        fill="#fbbc05"
        d="M5.7 13.9c-.4-1.3-.4-2.5 0-3.8V7.3H2.1a11 11 0 0 0 0 9.4l3.6-2.8Z"
      />
      <path
        fill="#ea4335"
        d="M12 5.5c1.6 0 3 .5 4.2 1.6l3.1-3.1C17.4 2.1 15 1 12 1a11 11 0 0 0-9.9 6.3l3.6 2.8A6.6 6.6 0 0 1 12 5.5Z"
      />
    </svg>
  );
}
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
export function SectionTitle({
  eyebrow,
  title,
  link,
  linkText,
}: {
  eyebrow: string;
  title: string;
  link?: string;
  linkText?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {link && (
        <Link href={link} className="text-link">
          {linkText || "Explore all"}
          <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {items.map((i, n) => (
        <span key={n}>
          <ChevronRight size={12} />
          {i.href ? (
            <Link href={i.href}>{i.label}</Link>
          ) : (
            <span aria-current="page">{i.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function PageHeading({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs?: { label: string; href?: string }[];
}) {
  return (
    <section className="page-heading">
      <div className="container">
        <Breadcrumbs items={crumbs || [{ label: title }]} />
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function CategoryCards() {
  return (
    <div className="category-grid">
      {categories.map((c) => (
        <Link key={c.id} href={`/categories/${c.id}`} className="category-card">
          <div className="category-picture">
            <StoreImage
              src={c.image}
              alt={`${c.name} category illustration`}
              width="750"
              height="500"
              loading="lazy"
            />
          </div>
          <div className="category-copy">
            <h3>{c.name}</h3>
            <p>{c.description}</p>
            <span className="category-explore">
              Explore category <ArrowRight size={14} />
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
export function FAQList({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`faq-list ${compact ? "compact" : ""}`}>
      {faqs.map((f) => (
        <details key={f.question} name="store-faq">
          <summary>
            {f.question}
            <Plus size={18} />
          </summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}
export function ServiceGlyph({
  type,
  size = 26,
}: {
  type: string;
  size?: number;
}) {
  const icons: Record<string, typeof Laptop> = {
    laptop: Laptop,
    desktop: Monitor,
    ram: MemoryStick,
    storage: HardDrive,
    system: AppWindow,
    mouse: MousePointer2,
  };
  const Icon = icons[type] || Laptop;
  return <Icon size={size} strokeWidth={1.6} />;
}
export function FinalCTA() {
  return (
    <section className="final-cta">
      <div className="container final-cta-inner">
        <div>
          <Eyebrow>LET’S FIND YOUR NEXT COMPUTER</Eyebrow>
          <h2>Looking for Your Next Computer?</h2>
          <p>Explore our products or contact our store for assistance.</p>
        </div>
        <div className="button-row">
          <Link className="btn btn-primary" href="/products">
            Explore Products
            <ArrowRight size={17} />
          </Link>
          <a
            className="btn btn-white"
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-about">
            <Logo />
            <p>{store.description}</p>
            <span className="footer-local">
              <MapPin size={14} />
              Kharadi, Pune, India
            </span>
          </div>
          <div>
            <h3>Explore</h3>
            <Link href="/products">All Products</Link>
            <Link href="/services">Our Services</Link>
            <Link href="/about">About Us</Link>
            <Link href="/contact">Contact Us</Link>
            <Link href="/faq">FAQ</Link>
          </div>
          <div>
            <h3>Shop by category</h3>
            {categories.map((c) => (
              <Link key={c.id} href={`/categories/${c.id}`}>
                {c.name}
              </Link>
            ))}
          </div>
          <div className="footer-contact">
            <h3>Visit our store</h3>
            <p>{store.address}</p>
            <a href={`tel:${store.phoneInternational}`}>
              <Phone size={14} />
              {store.phone}
            </a>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon size={16} />
              Chat on WhatsApp
              <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Prime Computers. All rights reserved.
          </span>
          <div>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms & Conditions</Link>
          </div>
        </div>
        <p className="footer-note">
          Client demonstration · Product visuals, specifications and prices are
          illustrative, not live inventory. Confirm details directly with the
          store.
        </p>
      </div>
    </footer>
  );
}
export function EnquiryEmpty({
  title = "Let’s find what you need.",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="empty-state">
      <span className="large-icon">
        <MessageCircle size={27} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      <a
        href={whatsappUrl()}
        className="btn btn-primary"
        target="_blank"
        rel="noopener noreferrer"
      >
        <WhatsAppIcon />
        Enquire with the store
      </a>
    </div>
  );
}
