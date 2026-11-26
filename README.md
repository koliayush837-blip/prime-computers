# Prime Computers — owner demo

An enquiry-led, responsive technology storefront for Prime Computers in Kharadi, Pune. Built in the provided Next.js App Router environment with React, TypeScript, Motion, Lucide, PostgreSQL and Drizzle ORM.

## Run

Use the platform-managed build and preview. Outside the platform, configure `DATABASE_URL` in a server-only `.env`, install dependencies, run `npx drizzle-kit push`, and run `npm run dev`. For a production domain set `SITE_URL` to its canonical HTTPS origin. Without a configured domain, canonical links, sitemap and WhatsApp product links use the request origin.

## Pages

- `/`: homepage, category discovery, four featured samples, refurbished collection, service and brand discovery, FAQ and store contact.
- `/products`: search, facets, price bounds, sorting and load more. Filter choices are reflected in the URL.
- `/categories/refurbished-laptops`, `/categories/new-laptops`, `/categories/desktop-computers`, `/categories/computer-accessories`.
- `/products/[slug]`: ten sample records, image gallery with detail crops and zoom, specification table, relevant and recently viewed products.
- `/wishlist`: an on-device shortlist.
- `/services`, `/about`, `/contact`, `/faq`, `/privacy`, `/terms` and a useful 404 page.
- `/sitemap.xml`, `/robots.txt`, `/api/health`, and write-only `POST /api/enquiries`.

## Editable content

`src/data/store.ts` contains the supplied business facts, telephone, WhatsApp destination, maps destination, reference rating, opening-hours guidance, FAQs and proposed services. `src/data/products.ts` contains all ten sample product records, four categories, image paths and discovery brands. The stable product slug is used for routes, saved items, product links and recently viewed items. Marketing composition is in `src/app/page.tsx`. Other page copy is in its corresponding route file.

Only the supplied business facts are asserted. The reference rating is not a live Google integration. ₹5,999 is a reference starting price, not a specific available unit. All product configurations, condition labels, prices and imagery are illustrative. Generated product photography and workspace imagery are not photographs of stock or the store. Unknown specifications use “Contact for details”. Gallery thumbnails are honest detail crops, not invented product angles.

## Data flow

1. Catalogue and instant search share the same typed sample source. No live stock is implied.
2. `prime-wishlist` and `prime-recent` store only product identifiers in this browser’s local storage. There is no customer account.
3. The contact form validates fields, requests consent and posts JSON to `/api/enquiries`. The server validates again, rejects cross-site browser submissions, limits message size, checks a honeypot and limits repeated enquiries from the same number. Drizzle writes an enquiry and returns a reference **only after** insertion. Failure responses never display a success state. Contact PII is not logged or exposed by a public read endpoint.
4. WhatsApp uses documented `wa.me` links, the supplied Indian number, and URL-encoded contextual messages. The customer must send the chat message. The website cannot see chat delivery.
5. `/api/health` performs a real database query.

## Deliberately not connected

No Supabase, admin login, inventory sync, image upload console, payment gateway, checkout, customer authentication, email/SMS notifications, analytics or live rating service is configured. Nothing simulates these functions. The provided stack uses PostgreSQL rather than a separately credentialed service. No API key is needed for WhatsApp click-to-chat or Google directions.

There is no public administration endpoint. Enquiries can be reviewed by an authorised database operator. A future admin must use authenticated, authorised server actions, an auditable role model, protected image uploads and appropriate retention controls. Never expose database credentials in browser code.

## Before a real launch

The owner should replace sample records and illustrative imagery, confirm hours, price references, current stock, services, specifications, purchase terms and privacy/retention arrangements. Set the production origin and use a secure managed database with backups and least-privilege access. Configure an authenticated staff inbox and notifications if required. A form receipt is currently a database acknowledgement, not a staff notification.

## Verification

Run `npx next typegen`, `npm exec tsc -- --noEmit --pretty false`, and `npm run build`. Then use the managed build-and-start healthcheck. `tests/storefront.mjs` exercises the public preview using Playwright, including database-backed form acknowledgement, invalid input, detail links, galleries, filter states, local persistence, mobile navigation and overflow checks. Test enquiries are removed after confirming persistence. Set `TEST_BASE_URL` if the server is not at `http://127.0.0.1:3000`.
