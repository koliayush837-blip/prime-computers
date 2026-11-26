// Owner-editable business information. Ratings are a supplied reference, not a live feed.
export const store = {
  name: "YOGESH COMPUTERS",
  tagline: "Smart Tech. Trusted Service.",
  location: "Kharadi, Pune",
  phone: "091194 44666",
  phoneInternational: "+919119444666",
  whatsapp: "919119444666",
  address:
    "Shop 119, 1st Floor, Global Business Hub, Opposite EON Free Zone Road, Kharadi, Pune, Maharashtra, India.",
  hours:
    "Please call or message before visiting to confirm today’s opening hours.",
  referenceRating: "4.6",
  referenceReviews: 380,
  refurbishedFrom: 5999,
  description:
    "Smart Tech. Trusted Service. Your local computer store in Kharadi, Pune — explore laptops, desktops, accessories and computer services.",
  maps:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      "Yogesh Computers, Shop 119, Global Business Hub, Kharadi, Pune, Maharashtra",
    ),
};
export const currency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
export const whatsappUrl = (
  message = "Hello Yogesh Computers, I would like to know more about your products.",
) => `https://wa.me/${store.whatsapp}?text=${encodeURIComponent(message)}`;
export const serviceEnquiry = (name: string) =>
  whatsappUrl(
    `Hello Yogesh Computers, I would like to enquire about ${name}. Please share the available options.`,
  );
export const services = [
  {
    id: "laptop-repair",
    name: "Laptop Repair",
    icon: "laptop",
    summary: "Discuss a laptop fault",
    description:
      "Tell us the model and the issue you are experiencing, from a damaged display to a laptop that will not start.",
  },
  {
    id: "desktop-repair",
    name: "Desktop Repair",
    icon: "desktop",
    summary: "Get help with your desktop",
    description:
      "Share your desktop configuration and symptoms to enquire about suitable repair options.",
  },
  {
    id: "ram-upgrade",
    name: "RAM Upgrade",
    icon: "ram",
    summary: "Explore memory options",
    description:
      "Ask about memory modules, supported capacities and compatibility with your specific computer.",
  },
  {
    id: "ssd-upgrade",
    name: "SSD Upgrade",
    icon: "storage",
    summary: "Explore storage upgrades",
    description:
      "Discuss SATA and NVMe storage options, supported form factors and your storage requirements.",
  },
  {
    id: "os-installation",
    name: "Operating System Installation",
    icon: "system",
    summary: "Discuss system setup",
    description:
      "Enquire about operating system compatibility, licensing requirements, backups and installation assistance.",
  },
  {
    id: "computer-accessories",
    name: "Computer Accessories",
    icon: "mouse",
    summary: "Find compatible accessories",
    description:
      "Get in touch about keyboards, mice, audio accessories, cables and compatible peripherals.",
  },
] as const;
export const faqs = [
  {
    question: "What types of laptops are available?",
    answer:
      "You can explore new and refurbished laptop categories in our catalogue. The products shown are illustrative samples. Please contact the store to confirm current models, configurations and prices.",
  },
  {
    question: "Do you sell refurbished laptops?",
    answer:
      "Yes. Yogesh Computers offers refurbished laptops, with a reference starting price of ₹5,999. Current pricing, condition and availability should be confirmed directly with the store.",
  },
  {
    question: "How can I check laptop specifications?",
    answer:
      "Open any product’s View details page to see its processor, RAM, storage, display and other specifications. Demo specifications are illustrative; ask the store to confirm the exact unit before purchasing.",
  },
  {
    question: "Can I enquire about a specific laptop?",
    answer:
      "Yes. Choose Enquire on WhatsApp on a product page. A chat opens with the model name and product link already included. Review the message and send it when you are ready.",
  },
  { question: "Where is Yogesh Computers located?", answer: store.address },
  {
    question: "How can I contact the store?",
    answer: `Call ${store.phone}, use the WhatsApp link, or leave a message through the Contact Us form. Please confirm opening hours before planning a visit.`,
  },
];
