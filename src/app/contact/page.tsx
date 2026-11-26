import { MapPin, Phone, Clock3, ArrowUpRight, Star } from "lucide-react";
import { PageHeading, WhatsAppIcon, GoogleMark } from "@/components/Shared";
import ContactForm from "@/components/ContactForm";
import { store, whatsappUrl } from "@/data/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Contact Us",
  "Visit Yogesh Computers at Shop 119, Global Business Hub, Kharadi, Pune. Call 091194 44666, chat on WhatsApp or leave a product enquiry.",
  "/contact",
);
export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string | string[] }>;
}) {
  const params = await searchParams;
  const product =
    typeof params.product === "string" ? params.product.slice(0, 160) : "";
  return (
    <>
      <PageHeading
        eyebrow="LET’S TALK COMPUTERS"
        title="Contact Us"
        description="A product question, a specific configuration or a store visit. Get in touch with Yogesh Computers, Kharadi."
      />
      <section className="section">
        <div className="container contact-layout">
          <div className="contact-information">
            <div className="micro-label">KHARADI, PUNE</div>
            <h2>Talk to the store.</h2>
            <p className="contact-intro">
              Connect directly for current stock, pricing and help choosing a
              computer.
            </p>
            <div className="contact-record">
              <span className="icon-tile">
                <Phone size={19} />
              </span>
              <div>
                <h3>Call Yogesh Computers</h3>
                <a
                  className="phone-link"
                  href={`tel:${store.phoneInternational}`}
                >
                  {store.phone}
                </a>
              </div>
            </div>
            <div className="contact-record">
              <span className="icon-tile">
                <WhatsAppIcon size={21} />
              </span>
              <div>
                <h3>WhatsApp enquiries</h3>
                <p>Start a conversation on your phone or desktop.</p>
                <a
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={whatsappUrl()}
                >
                  Chat on WhatsApp
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="contact-record">
              <span className="icon-tile">
                <MapPin size={20} />
              </span>
              <div>
                <h3>Visit our store</h3>
                <p>{store.address}</p>
                <a
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={store.maps}
                >
                  Get directions
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="contact-record">
              <span className="icon-tile">
                <Clock3 size={20} />
              </span>
              <div>
                <h3>Opening hours</h3>
                <p>{store.hours}</p>
              </div>
            </div>
            <div className="reference-rating">
              <GoogleMark />
              <span>
                <strong>
                  {store.referenceRating}/5{" "}
                  <Star size={12} fill="currentColor" />
                </strong>{" "}
                · {store.referenceReviews} Google reviews
                <small>Supplied reference rating, not a live feed.</small>
              </span>
            </div>
          </div>
          <div className="form-panel">
            <ContactForm initialProduct={product} />
          </div>
        </div>
      </section>
    </>
  );
}
