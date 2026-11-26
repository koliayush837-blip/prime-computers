export const categories = [
  {
    id: "refurbished-laptops",
    name: "Refurbished Laptops",
    short: "Refurbished",
    description: "Business-class laptops, better value.",
    image: "/images/category-refurbished.webp",
    intro:
      "Explore pre-owned business laptops and compare illustrative configurations. Ask the store about each unit’s condition and current price.",
  },
  {
    id: "new-laptops",
    name: "New Laptops",
    short: "New laptops",
    description: "Everyday power, fresh possibilities.",
    image: "/images/category-new-laptop.webp",
    intro:
      "Find a laptop for your next project, study session or working day. Explore sample configurations and enquire about current options.",
  },
  {
    id: "desktop-computers",
    name: "Desktop Computers",
    short: "Desktops",
    description: "Performance for your workspace.",
    image: "/images/category-desktop.webp",
    intro:
      "Explore desktop configurations for a dedicated workspace. Contact the store to confirm the system, monitor and accessories included.",
  },
  {
    id: "computer-accessories",
    name: "Computer Accessories",
    short: "Accessories",
    description: "The essentials that complete your setup.",
    image: "/images/category-accessories.webp",
    intro:
      "Explore the finishing touches for your desk, from keyboards and mice to audio accessories. Ask about compatible options.",
  },
] as const;
export type CategoryId = (typeof categories)[number]["id"];
export type Product = {
  slug: string;
  brand: string;
  model: string;
  category: CategoryId;
  condition: "New" | "Refurbished" | "Used";
  processor: string | null;
  ram: string | null;
  storage: string | null;
  display: string | null;
  graphics: string | null;
  os: string | null;
  price: number;
  image: string;
  description: string;
  isDemo: true;
  sequence: number;
};
// Illustrative, owner-replaceable catalogue. These are not verified listings or live stock.
const sample = (
  product: Omit<Product, "isDemo" | "graphics" | "os">,
): Product => ({ ...product, isDemo: true, graphics: null, os: null });
export const products: Product[] = [
  sample({
    slug: "dell-latitude-5420",
    brand: "Dell",
    model: "Latitude 5420",
    category: "refurbished-laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-1145G7",
    ram: "16 GB",
    storage: "512 GB SSD",
    display: "14-inch Full HD",
    price: 26999,
    image: "/images/compact-laptop.webp",
    description:
      "A compact business-laptop example for everyday office work, research and multitasking. This sample pairs an 11th-generation Core i5 with solid-state storage.",
    sequence: 10,
  }),
  sample({
    slug: "hp-elitebook-840-g5",
    brand: "HP",
    model: "EliteBook 840 G5",
    category: "refurbished-laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-8350U",
    ram: "8 GB",
    storage: "256 GB SSD",
    display: "14-inch Full HD",
    price: 20999,
    image: "/images/silver-business.webp",
    description:
      "An illustrative slim, 14-inch business notebook configuration for documents, browsing and a portable workspace.",
    sequence: 9,
  }),
  sample({
    slug: "lenovo-thinkpad-t480",
    brand: "Lenovo",
    model: "ThinkPad T480",
    category: "refurbished-laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-8250U",
    ram: "16 GB",
    storage: "256 GB SSD",
    display: "14-inch Full HD",
    price: 22999,
    image: "/images/refurbished.webp",
    description:
      "A familiar business notebook format with a practical 14-inch display. Compare this sample configuration with your day-to-day requirements.",
    sequence: 8,
  }),
  sample({
    slug: "asus-vivobook-15",
    brand: "ASUS",
    model: "VivoBook 15",
    category: "new-laptops",
    condition: "New",
    processor: "Intel Core i3-1215U",
    ram: "8 GB",
    storage: "512 GB SSD",
    display: "15.6-inch Full HD",
    price: 37999,
    image: "/images/new-laptop.webp",
    description:
      "A larger-screen everyday laptop example for classes, office tasks and home use. Exact model variants differ; confirm your configuration with the store.",
    sequence: 7,
  }),
  sample({
    slug: "hp-probook-440-g8",
    brand: "HP",
    model: "ProBook 440 G8",
    category: "refurbished-laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-1135G7",
    ram: "16 GB",
    storage: "512 GB SSD",
    display: "14-inch Full HD",
    price: 27999,
    image: "/images/silver-business.webp",
    description:
      "A portable business-laptop sample with an 11th-generation processor and an illustrative 16 GB memory configuration.",
    sequence: 6,
  }),
  sample({
    slug: "acer-aspire-5",
    brand: "Acer",
    model: "Aspire 5",
    category: "new-laptops",
    condition: "New",
    processor: "AMD Ryzen 5 5500U",
    ram: "8 GB",
    storage: "512 GB SSD",
    display: "15.6-inch Full HD",
    price: 42999,
    image: "/images/compact-laptop.webp",
    description:
      "An illustrative Ryzen-powered option for a home or study desk. Explore this sample and ask about the Aspire variants currently available.",
    sequence: 5,
  }),
  sample({
    slug: "dell-latitude-5490",
    brand: "Dell",
    model: "Latitude 5490",
    category: "refurbished-laptops",
    condition: "Used",
    processor: "Intel Core i5-8250U",
    ram: "8 GB",
    storage: "256 GB SSD",
    display: "14-inch HD",
    price: 16999,
    image: "/images/refurbished.webp",
    description:
      "A pre-owned business notebook sample. Ask the store about the actual unit’s cosmetic condition, battery, display and included accessories.",
    sequence: 4,
  }),
  sample({
    slug: "dell-optiplex-7080",
    brand: "Dell",
    model: "OptiPlex 7080",
    category: "desktop-computers",
    condition: "Refurbished",
    processor: "Intel Core i5-10500",
    ram: "16 GB",
    storage: "512 GB SSD",
    display: null,
    price: 24999,
    image: "/images/desktop.webp",
    description:
      "A business desktop sample for a dedicated workstation. The image illustrates a complete desk setup; a monitor and peripherals are not confirmed inclusions.",
    sequence: 3,
  }),
  sample({
    slug: "lenovo-thinkpad-t14",
    brand: "Lenovo",
    model: "ThinkPad T14 Gen 1",
    category: "refurbished-laptops",
    condition: "Refurbished",
    processor: "AMD Ryzen 5 PRO 4650U",
    ram: "16 GB",
    storage: "512 GB SSD",
    display: "14-inch Full HD",
    price: 28999,
    image: "/images/compact-laptop.webp",
    description:
      "An illustrative compact ThinkPad configuration with Ryzen processing and solid-state storage for a portable office setup.",
    sequence: 2,
  }),
  sample({
    slug: "logitech-mk270",
    brand: "Logitech",
    model: "MK270 Wireless Combo",
    category: "computer-accessories",
    condition: "New",
    processor: null,
    ram: null,
    storage: null,
    display: null,
    price: 1799,
    image: "/images/accessories.webp",
    description:
      "A wireless keyboard-and-mouse combo example. The category illustration also shows headphones, which are not part of this sample combo.",
    sequence: 1,
  }),
];
export const productName = (p: Product) => `${p.brand} ${p.model}`;
export const getCategory = (id: string) => categories.find((c) => c.id === id);
export const matchesProduct = (p: Product, query: string) =>
  query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) =>
      `${productName(p)} ${p.processor || ""} ${p.ram || ""} ${p.storage || ""} ${p.condition} ${getCategory(p.category)?.name}`
        .toLowerCase()
        .includes(word),
    );
export const brands = ["Dell", "HP", "Lenovo", "ASUS", "Acer", "Apple", "MSI"];
