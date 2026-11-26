import { ArrowUpRight, Info } from "lucide-react";
import {
  PageHeading,
  Eyebrow,
  ServiceGlyph,
  WhatsAppIcon,
  FinalCTA,
} from "@/components/Shared";
import { services, serviceEnquiry } from "@/data/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Computer Services",
  "Discuss laptop and desktop repairs, RAM and SSD upgrades, operating system installation and accessories with Yogesh Computers. Service options require store confirmation.",
  "/services",
);
export default function ServicesPage() {
  return (
    <>
      <PageHeading
        eyebrow="LOCAL COMPUTER ASSISTANCE"
        title="Computer Services"
        description="Explore the ways we can discuss your computer setup, from a memory upgrade to help with a laptop issue."
      />
      <section className="section">
        <div className="container">
          <div className="inventory-note">
            <Info size={17} />
            <p>
              <strong>Proposed service directory.</strong> These editable demo
              entries are not confirmed service commitments. Enquire about
              scope, pricing and availability.
            </p>
          </div>
          <div className="service-card-grid">
            {services.map((s, i) => (
              <article id={s.id} className="service-card" key={s.id}>
                <div className="service-card-top">
                  <span className="icon-tile">
                    <ServiceGlyph type={s.icon} size={27} />
                  </span>
                  <span>0{i + 1}</span>
                </div>
                <div className="micro-label">SERVICE ENQUIRY</div>
                <h2>{s.name}</h2>
                <p>{s.description}</p>
                <a
                  href={serviceEnquiry(s.name)}
                  className="text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsAppIcon size={17} />
                  Enquire about service
                  <ArrowUpRight size={14} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-soft">
        <div className="container">
          <Eyebrow>GETTING STARTED</Eyebrow>
          <h2>Before you get in touch</h2>
          <div className="steps-grid">
            {[
              [
                "01",
                "Share your model",
                "Include the laptop model or your desktop’s main components so the store can understand your setup.",
              ],
              [
                "02",
                "Describe your needs",
                "Tell us what is not working, which upgrade you have in mind, or what you want to do with your computer.",
              ],
              [
                "03",
                "Confirm the details",
                "Ask the store to confirm compatibility, service scope, estimates and any applicable terms before proceeding.",
              ],
            ].map(([n, title, text]) => (
              <div key={n}>
                <span>{n}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <FinalCTA />
    </>
  );
}
