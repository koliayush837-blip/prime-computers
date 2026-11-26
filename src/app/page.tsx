import { StoreImage } from "@/components/StoreImage";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Star,
  MapPin,
  Store,
  Laptop,
  MonitorSmartphone,
  MessagesSquare,
  Tag,
  MessageSquare,
  Layers3,
  RefreshCw,
  Headphones,
  SlidersHorizontal,
} from "lucide-react";
import { categories, products, productName, brands } from "@/data/products";
import { store, services, currency } from "@/data/store";
import {
  Eyebrow,
  SectionTitle,
  GoogleMark,
  CategoryCards,
  FAQList,
  FinalCTA,
  ServiceGlyph,
} from "@/components/Shared";
import { ProductCard, ProductWhatsApp } from "@/components/ProductCard";
import { Reveal } from "@/components/StoreProvider";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Laptops, Desktops & Accessories in Kharadi, Pune",
  "Discover Yogesh Computers in Kharadi, Pune — Smart Tech. Trusted Service. Explore new and refurbished laptops, desktop computers and accessories, then enquire directly with the store.",
  "/",
);
const highlights = [
  { icon: Store, title: "Local Computer Store", text: "Kharadi, Pune" },
  { icon: Laptop, title: "Refurbished Laptops", text: "Starting from ₹5,999" },
  {
    icon: MonitorSmartphone,
    title: "Complete Tech Range",
    text: "Laptops, desktops & accessories",
  },
  {
    icon: MessagesSquare,
    title: "Direct Store Enquiries",
    text: "Connect with us on WhatsApp",
  },
];
export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-art">
          <StoreImage
            src="/images/hero-laptop.webp"
            alt="Illustrative silver laptop with a sculptural blue wallpaper on a pale blue studio display"
            width="1536"
            height="1024"
            fetchPriority="high"
          />
        </div>
        <div className="container hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">
              <i />
              YOUR TRUSTED COMPUTER STORE
            </div>
            <h1 id="hero-heading">
              <span>Find the Right Laptop.</span>
              <span>At the Right Price.</span>
            </h1>
            <p className="hero-description">
              Explore quality computers, refurbished laptops and essential
              accessories for work, study and everyday performance.
            </p>
            <div className="button-row hero-buttons">
              <Link
                href="/products?category=laptops"
                className="btn btn-primary"
              >
                Explore Laptops
                <ArrowRight size={17} />
              </Link>
              <Link href="/contact" className="btn btn-white">
                <MessageSquare size={17} />
                Contact Us
              </Link>
            </div>
            <div
              className="hero-rating"
              title="Reference Google Business rating supplied for this demo, not a live rating"
            >
              <GoogleMark />
              <span className="stars" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
                ))}
              </span>
              <strong>{store.referenceRating}/5</strong>
              <i />
              <span>{store.referenceReviews} Google reviews</span>
            </div>
          </div>
          <div className="hero-price">
            <div className="price-icon">
              <Tag size={23} strokeWidth={1.7} />
            </div>
            <div>
              <span>Refurbished laptops</span>
              <strong>
                <small>From</small> {currency(store.refurbishedFrom)}
              </strong>
            </div>
          </div>
        </div>
      </section>
      <section className="trust-strip" aria-label="Store highlights">
        <div className="container trust-grid">
          {highlights.map((h) => (
            <div key={h.title} className="trust-item">
              <span className="trust-icon">
                <h.icon size={25} strokeWidth={1.65} />
              </span>
              <div>
                <h2>{h.title}</h2>
                <p>{h.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="section categories-section">
        <div className="container">
          <SectionTitle
            eyebrow="EXPLORE OUR RANGE"
            title="Shop by Category"
            link="/products"
            linkText="View all products"
          />
          <CategoryCards />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="THE PRODUCT EDIT"
            title="Featured Products"
            link="/products"
            linkText="Explore catalogue"
          />
          <p className="section-intro">
            A selection from our demo catalogue. Enquire for current prices and
            availability.
          </p>
          <div className="product-grid">
            {products.slice(0, 4).map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.035}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container value-showcase">
          <div className="value-copy">
            <Eyebrow>THE REFURBISHED COLLECTION</Eyebrow>
            <h2>
              Smart Performance.
              <br />
              <em>Better Value.</em>
            </h2>
            <p>
              A second life for business-class laptops. Compare models and
              specifications, then ask us about the right addition to your desk.
            </p>
            <Link
              href={`/categories/${categories[0].id}`}
              className="btn btn-white"
            >
              Explore refurbished
              <ArrowRight size={16} />
            </Link>
            <span className="value-note">
              Reference starting price: {currency(store.refurbishedFrom)}
            </span>
          </div>
          <div className="value-products">
            {[products[1], products[2]].map((p) => (
              <div className="value-product" key={p.slug}>
                <Link className="value-photo" href={`/products/${p.slug}`}>
                  <StoreImage
                    src={p.image}
                    alt={`Illustrative ${productName(p)} category visual`}
                    loading="lazy"
                    width="180"
                    height="140"
                  />
                </Link>
                <div>
                  <span className="micro-label">
                    SAMPLE · {p.condition.toUpperCase()}
                  </span>
                  <Link href={`/products/${p.slug}`}>
                    <h3>{productName(p)}</h3>
                  </Link>
                  <p>
                    {p.processor} · {p.ram} RAM
                  </p>
                  <p>{p.storage}</p>
                  <strong>
                    {currency(p.price)} <small>Demo price</small>
                  </strong>
                </div>
                <ProductWhatsApp product={p} compact />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section why-section">
        <div className="container">
          <SectionTitle
            eyebrow="YOUR NEIGHBOURHOOD TECH STORE"
            title="Why Yogesh Computers?"
          />
          <div className="why-grid">
            {[
              {
                icon: Layers3,
                title: "Computer Products",
                text: "Explore laptops, desktops and everyday accessories in one place.",
              },
              {
                icon: RefreshCw,
                title: "Refurbished Options",
                text: "Compare pre-owned laptop configurations to find a fit for your needs.",
              },
              {
                icon: MapPin,
                title: "Local Store Assistance",
                text: "Visit our store at Global Business Hub in Kharadi, Pune.",
              },
              {
                icon: Headphones,
                title: "Direct Enquiry Support",
                text: "Talk to the store about a model, its specifications and current pricing.",
              },
            ].map((v) => (
              <div key={v.title}>
                <v.icon size={26} strokeWidth={1.5} />
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <SectionTitle
            eyebrow="BEYOND THE COMPUTER"
            title="Explore Our Services"
            link="/services"
            linkText="All services"
          />
          <p className="section-intro">
            Proposed service options. Contact us to confirm availability for
            your device.
          </p>
          <div className="service-links">
            {services.map((s) => (
              <Link href={`/services#${s.id}`} key={s.id}>
                <span className="icon-tile">
                  <ServiceGlyph type={s.icon} />
                </span>
                <span>
                  <strong>{s.name}</strong>
                  <small>{s.summary}</small>
                </span>
                <ArrowUpRight size={16} />
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="section brand-section">
        <div className="container">
          <Eyebrow>BROWSE BY BRAND</Eyebrow>
          <div className="brand-strip">
            {brands.map((b) => (
              <Link
                href={`/products?brand=${encodeURIComponent(b)}`}
                key={b}
                className={`brand-label brand-${b.toLowerCase()}`}
              >
                {b === "HP" ? "hp" : b}
              </Link>
            ))}
          </div>
          <p className="fine-print">
            Discovery labels only. Brand names do not imply authorised
            partnerships or current availability.
          </p>
        </div>
      </section>
      <section className="section faq-section">
        <div className="container split-faq">
          <div>
            <Eyebrow>GOOD TO KNOW</Eyebrow>
            <h2>
              Frequently Asked
              <br />
              Questions
            </h2>
            <p>A few helpful details before you explore.</p>
            <Link href="/faq" className="text-link">
              All FAQs
              <ArrowRight size={15} />
            </Link>
          </div>
          <FAQList compact />
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
