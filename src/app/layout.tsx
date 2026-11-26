import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Header from "@/components/Header";
import { Footer, WhatsAppIcon } from "@/components/Shared";
import { StoreProvider } from "@/components/StoreProvider";
import { store, whatsappUrl } from "@/data/store";
import { siteOrigin } from "@/lib/seo";
import "./globals.css";
import "./store-pages.css";
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102a43",
};
export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(await siteOrigin()),
    title: {
      default: "Yogesh Computers | Smart Tech. Trusted Service. — Kharadi, Pune",
      template: "%s | Yogesh Computers",
    },
    description: store.description,
    applicationName: "Yogesh Computers",
    icons: { icon: "/brand-icon.png" },
    openGraph: {
      siteName: "Yogesh Computers",
      type: "website",
      locale: "en_IN",
    },
    twitter: { card: "summary_large_image" },
  };
}
export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const origin = await siteOrigin();
  const business = {
    "@context": "https://schema.org",
    "@type": "ComputerStore",
    name: store.name,
    telephone: store.phoneInternational,
    url: origin,
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Shop 119, 1st Floor, Global Business Hub, Opposite EON Free Zone Road, Kharadi",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
  };
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/fonts/manrope-latin.woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(business).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <StoreProvider origin={origin}>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
          <a
            href={whatsappUrl()}
            className="floating-chat"
            aria-label="Chat with Yogesh Computers on WhatsApp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="floating-label">Chat with the store</span>
            <WhatsAppIcon size={27} />
          </a>
        </StoreProvider>
      </body>
    </html>
  );
}
