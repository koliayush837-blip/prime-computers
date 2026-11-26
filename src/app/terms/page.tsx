import { PolicyPage } from "@/components/PolicyPage";
import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta(
  "Terms & Conditions",
  "Website terms covering illustrative product information, service enquiries, pricing and direct store confirmation.",
  "/terms",
);
export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms & Conditions"
      intro="Please read these details about the demonstration catalogue and the store enquiry process."
      sections={[
        {
          title: "About this website",
          text: "This is a client demonstration for Yogesh Computers in Kharadi, Pune. It is an enquiry-led catalogue, not an online checkout. Browsing, saving a product or submitting an enquiry does not create an order, process a payment or reserve an item.",
        },
        {
          title: "Sample products and images",
          text: "All listed products are labelled samples. Their prices, configurations, conditions and generated illustrative photography demonstrate the catalogue experience and do not represent verified inventory. Verify the exact model, physical condition, accessories and total price directly with the store.",
        },
        {
          title: "Reference information",
          text: "The refurbished-laptop starting price of ₹5,999 and Google Business rating of 4.6/5 based on 380 reviews are supplied business references, not live feeds. The starting price is not a promise that a particular configuration is available at that price.",
        },
        {
          title: "Services and purchase terms",
          text: "Services shown are proposed, editable entries until the owner confirms them. No repair outcome, warranty, battery condition, return policy, delivery arrangement or turnaround time is promised by this demo. Ask the store to explain all applicable terms for the specific product or service before agreeing to purchase.",
        },
        {
          title: "Brands and external links",
          text: "Product and brand names identify models and discovery categories. They do not imply an authorised dealership, certification, partnership or endorsement. WhatsApp conversations and Google Maps directions are provided through external services.",
        },
        {
          title: "Enquiries and acceptable use",
          text: "Use the contact form for genuine product and service questions. Provide accurate contact information and do not submit spam or sensitive payment details. A saved reference confirms only that the website stored an enquiry, not that a staff member has read or accepted it.",
        },
      ]}
    />
  );
}
