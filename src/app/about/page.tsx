import Link from "next/link";
import {
  ArrowRight,
  MapPin,
  ArrowUpRight,
  Store,
  Laptop,
  MessageSquare,
} from "lucide-react";
import {
  Eyebrow,
  Breadcrumbs,
  CategoryCards,
  SectionTitle,
  WhatsAppIcon,
} from "@/components/Shared";
import AboutGallery from "@/components/AboutGallery";
import { store, whatsappUrl } from "@/data/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "About Us",
  "Meet Prime Computers, your local computer and electronics store at Global Business Hub in Kharadi, Pune. Explore our product categories and get in touch.",
  "/about",
  "/images/workspace.webp",
);
export default function AboutPage() {
  return (
    <>
      <div className="about-hero">
        <div className="container">
          <Breadcrumbs items={[{ label: "About Us" }]} />
          <div className="about-grid">
            <div>
              <Eyebrow>ABOUT PRIME COMPUTERS</Eyebrow>
              <h1>
                Your local
                <br />
                computer store.
              </h1>
              <p>
                Prime Computers is a computer and electronics store in Kharadi,
                Pune. We bring together laptops, desktop computers, accessories
                and computer-related enquiries.
              </p>
              <p>
                Whether you’re putting together a workspace or exploring a
                refurbished laptop, start with the specifications that matter to
                you. Contact the store to confirm your options.
              </p>
              <div className="button-row">
                <Link href="/products" className="btn btn-primary">
                  Explore Products
                  <ArrowRight size={16} />
                </Link>
                <Link href="/contact" className="btn btn-white">
                  <MapPin size={16} />
                  Visit the store
                </Link>
              </div>
            </div>
            <AboutGallery />
          </div>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <SectionTitle eyebrow="WHAT WE OFFER" title="Explore Our Range" />
          <CategoryCards />
        </div>
      </section>
      <section className="section section-soft">
        <div className="container about-bottom">
          <div>
            <Eyebrow>FIND US IN KHARADI</Eyebrow>
            <h2>Visit Prime Computers</h2>
            <p>{store.address}</p>
            <a
              href={store.maps}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open directions
              <ArrowUpRight size={15} />
            </a>
          </div>
          <div className="visit-box">
            <span className="icon-tile">
              <MessageSquare size={23} />
            </span>
            <h3>Plan your visit</h3>
            <p>
              Message the store to check opening hours and the models you would
              like to see.
            </p>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <WhatsAppIcon />
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
