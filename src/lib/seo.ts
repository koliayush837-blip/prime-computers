import { headers } from "next/headers";
import type { Metadata } from "next";
export function staticOrigin() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}
export async function siteOrigin() {
  if (process.env.SITE_URL) return new URL(process.env.SITE_URL).origin;
  const h = await headers();
  const host = (h.get("x-forwarded-host") || h.get("host") || "localhost:3000")
    .split(",")[0]
    .trim();
  const safeHost = /^[\w.\-:]+$/.test(host) ? host : "localhost:3000";
  const proto =
    h.get("x-forwarded-proto")?.split(",")[0] === "https" ||
    !/^(localhost|127\.0\.0\.1)/.test(safeHost)
      ? "https"
      : "http";
  return `${proto}://${safeHost}`;
}
export function pageMeta(
  title: string,
  description: string,
  path: string,
  image = "/images/hero-laptop.webp",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | Yogesh Computers`,
      description,
      url: path,
      siteName: "Yogesh Computers",
      type: "website",
      locale: "en_IN",
      images: [
        { url: image, alt: "Yogesh Computers illustrative product showcase" },
      ],
    },
  };
}
