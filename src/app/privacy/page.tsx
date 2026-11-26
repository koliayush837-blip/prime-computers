import { PolicyPage } from "@/components/PolicyPage";
import { pageMeta } from "@/lib/seo";
import { store } from "@/data/store";
export const metadata = pageMeta(
  "Privacy Policy",
  "How this Yogesh Computers demonstration website handles enquiry information, on-device preferences and third-party links.",
  "/privacy",
);
export default function PrivacyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      intro="How information is handled when you explore this website or leave an enquiry."
      sections={[
        {
          title: "Information you provide",
          text: "The enquiry form asks for your name, phone number and message. Email and an interested product are optional. A successful submission stores these fields, a reference number and a submission timestamp in the website’s PostgreSQL database. Do not include banking information, passwords or sensitive personal details.",
        },
        {
          title: "How enquiries are used",
          text: "Enquiry details are collected so the store can understand and respond to your request. Submitting the form requires your consent. The demo records the enquiry but does not send automatic email, SMS or WhatsApp notifications. There is no public page or API for reading submitted enquiries.",
        },
        {
          title: "Your device preferences",
          text: "Wishlist items and recently viewed product identifiers are saved in your browser’s local storage. They are not linked to a customer account or uploaded to the enquiry database. Remove a product with its heart button, or clear this site’s browser data to remove all locally saved preferences.",
        },
        {
          title: "External services",
          text: "WhatsApp and Google Maps links open services provided by other companies, whose own privacy notices apply. A WhatsApp enquiry may prefill the product name and public product link, but no chat message is sent until you choose to send it. This application does not add advertising trackers or analytics cookies.",
        },
        {
          title: "Storage and deletion requests",
          text: "Saved enquiries remain in the configured database until removed by its operator. This demo does not implement an automatic retention period or a customer account. You can request access, correction or deletion by contacting the store with your enquiry reference, without sharing sensitive documents through the form.",
        },
        {
          title: "Contact for privacy questions",
          text: `For a question about an enquiry, call ${store.phone} or visit Yogesh Computers at ${store.address} Confirm the store’s current privacy and retention arrangements directly before sharing additional information.`,
        },
      ]}
    />
  );
}
