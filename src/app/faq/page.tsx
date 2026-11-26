import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { PageHeading, FAQList, WhatsAppIcon } from "@/components/Shared";
import { whatsappUrl } from "@/data/store";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Frequently Asked Questions",
  "Answers about refurbished laptops, sample configurations, product enquiries, and visiting Yogesh Computers in Kharadi, Pune.",
  "/faq",
);
export default function FAQPage() {
  return (
    <>
      <PageHeading
        eyebrow="GOOD TO KNOW"
        title="Frequently Asked Questions"
        description="Helpful answers about our product catalogue, refurbished options and getting in touch with the store."
      />
      <section className="section">
        <div className="container faq-page-grid">
          <FAQList />
          <aside className="faq-help">
            <span className="icon-tile">
              <MessageCircle size={23} />
            </span>
            <h2>Have another question?</h2>
            <p>
              Tell the store what you’re looking for, or ask about a particular
              model.
            </p>
            <a
              href={whatsappUrl()}
              className="btn btn-primary"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Chat on WhatsApp
            </a>
            <Link className="text-link" href="/contact">
              Contact details
              <ArrowRight size={14} />
            </Link>
          </aside>
        </div>
      </section>
    </>
  );
}
