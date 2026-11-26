import "dotenv/config";
import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { eq } from "drizzle-orm";
import { db, pool } from "../src/db/index.ts";
import { enquiries } from "../src/db/schema.ts";

const base = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";
const artifacts = "tests/artifacts";
const report = {
  passed: [],
  routes: [],
  responsive: [],
  consoleErrors: [],
  pageErrors: [],
  started: new Date().toISOString(),
};
const testEmail = `prime-qa-${Date.now()}@example.invalid`;
const browser = await chromium.launch({
  headless: true,
  args: ["--no-sandbox"],
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const page = await context.newPage();
let expectedFailure = false;
page.on("pageerror", (e) =>
  report.pageErrors.push({ url: page.url(), message: e.message }),
);
page.on("console", (e) => {
  if (e.type() === "error" && !expectedFailure)
    report.consoleErrors.push({ url: page.url(), message: e.text() });
});
const go = async (path) => {
  await page.goto(base + path, { waitUntil: "networkidle" });
};
const pass = (text) => {
  report.passed.push(text);
  console.log("PASS", text);
};
const checkWhatsApp = (href, text) => {
  const u = new URL(href);
  assert.equal(u.origin, "https://wa.me");
  assert.equal(u.pathname, "/919119444666");
  assert.ok(u.searchParams.get("text").includes(text));
};
await fs.mkdir(artifacts, { recursive: true });
try {
  const health = await (await fetch(base + "/api/health")).json();
  assert.equal(health.ok, true);
  const sitemap = await (await fetch(base + "/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    (m) => new URL(m[1]).pathname,
  );
  assert.equal(paths.filter((p) => p.startsWith("/products/")).length, 10);
  assert.equal(paths.filter((p) => p.startsWith("/categories/")).length, 4);
  for (const path of [...paths, "/wishlist"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.ok(html.includes("<h1"), `Heading at ${path}`);
    assert.ok(html.includes('rel="canonical"'), `Canonical at ${path}`);
    assert.ok(!html.includes('href="#"'), `No empty links at ${path}`);
    report.routes.push(path);
  }
  assert.equal((await fetch(base + "/robots.txt")).status, 200);
  assert.equal((await fetch(base + "/products/not-a-sample")).status, 404);
  pass(
    `${report.routes.length} public pages, 10 detail routes, 4 categories, metadata, sitemap, robots and 404`,
  );
  await go("/");
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `${artifacts}/home-1440.png` });
  assert.equal(await page.locator(".category-card").count(), 4);
  const imageFailures = await page
    .locator("img")
    .evaluateAll((imgs) =>
      imgs.filter((i) => i.complete && !i.naturalWidth).map((i) => i.src),
    );
  assert.deepEqual(imageFailures, []);
  await page.getByRole("button", { name: "Laptops", exact: true }).click();
  await expect(page.locator("#shop-menu")).toBeVisible();
  await page
    .locator("#shop-menu")
    .getByRole("link", { name: /New Laptops/ })
    .click();
  await expect(page).toHaveURL(/categories\/new-laptops/);
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(2);
  pass("Mega menu and category navigation");
  await page
    .getByRole("button", { name: "Search catalogue", exact: true })
    .click();
  const search = page.getByRole("textbox", {
    name: "Search products",
    exact: true,
  });
  await search.fill("8350U");
  await expect(page.locator(".search-results>a")).toHaveCount(1);
  await expect(page.locator(".search-results")).toContainText(
    "EliteBook 840 G5",
  );
  await search.fill("no-such-sample-xyz");
  await expect(
    page.getByRole("heading", { name: "No matching products" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search", exact: true }).click();
  await expect(search).toHaveValue("");
  await search.fill("Dell");
  await search.press("Enter");
  await expect(page).toHaveURL(/q=Dell/);
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(3);
  pass(
    "Instant model/processor search, empty suggestions, clearing and full results",
  );
  await go("/products");
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(6);
  await page.getByRole("button", { name: "Load more products" }).click();
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(10);
  await page.getByLabel("Sort products").selectOption("price-asc");
  await expect(
    page.locator(".catalogue-grid .product-card").first(),
  ).toContainText("MK270");
  await page.getByLabel("Sort products").selectOption("price-desc");
  await expect(
    page.locator(".catalogue-grid .product-card").first(),
  ).toContainText("Aspire 5");
  await page.getByLabel("Sort products").selectOption("newest");
  await expect(
    page.locator(".catalogue-grid .product-card").first(),
  ).toContainText("Latitude 5420");
  const sidebar = page.locator(".filter-sidebar");
  await sidebar.getByLabel("HP", { exact: true }).check();
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(2);
  await sidebar.getByRole("button", { name: "Clear all", exact: true }).click();
  await sidebar.getByLabel("RAM", { exact: true }).selectOption("16 GB");
  await sidebar
    .getByLabel("Storage", { exact: true })
    .selectOption("512 GB SSD");
  await sidebar
    .getByLabel("Processor", { exact: true })
    .selectOption("AMD Ryzen 5");
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(1);
  await expect(page.locator(".catalogue-grid")).toContainText("ThinkPad T14");
  await sidebar.getByLabel("Condition", { exact: true }).selectOption("New");
  await expect(
    page.getByRole("heading", { name: "No matching sample products" }),
  ).toBeVisible();
  await sidebar.getByRole("button", { name: "Clear all", exact: true }).click();
  await page.getByLabel("desktop maximum price", { exact: true }).fill("20000");
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(2);
  await page.getByLabel("desktop minimum price", { exact: true }).fill("10000");
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(1);
  await sidebar.getByRole("button", { name: "Clear all", exact: true }).click();
  await sidebar.getByRole("button", { name: /Desktop Computers/ }).click();
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(1);
  await expect(page.locator(".catalogue-grid")).toContainText("OptiPlex");
  pass(
    "All catalogue facets, combined filters, price bounds, category count, three sort modes and load more",
  );
  await go("/products?brand=Apple");
  await expect(
    page.getByRole("heading", { name: "No matching sample products" }),
  ).toBeVisible();
  checkWhatsApp(
    await page.locator(".empty-state a").getAttribute("href"),
    "Apple",
  );
  pass("Brand discovery with no inventory has a relevant enquiry state");
  await go("/products/dell-latitude-5420");
  await page
    .getByRole("button", { name: "Next product image", exact: true })
    .click();
  await expect(page.locator(".gallery-arrows")).toContainText("2 / 3");
  await page
    .getByRole("button", { name: "Show lower detail", exact: true })
    .click();
  await expect(page.locator(".gallery-arrows")).toContainText("3 / 3");
  await page
    .getByRole("button", { name: "Enlarge product image", exact: true })
    .click();
  await expect(page.locator("dialog.lightbox")).toBeVisible();
  await page.getByRole("button", { name: "Zoom in", exact: true }).click();
  await expect(page.locator(".lightbox-photo")).toHaveClass(/zoomed/);
  await page.keyboard.press("ArrowRight");
  await expect(page.locator(".lightbox-controls")).toContainText("1 of 3");
  await page.keyboard.press("Escape");
  checkWhatsApp(
    await page.locator(".detail-actions a").getAttribute("href"),
    "Dell Latitude 5420",
  );
  assert.ok(
    decodeURIComponent(
      await page.locator(".detail-actions a").getAttribute("href"),
    ).includes("/products/dell-latitude-5420"),
  );
  await page
    .getByRole("button", {
      name: "Save Dell Latitude 5420 to wishlist",
      exact: true,
    })
    .click();
  await go("/wishlist");
  await expect(page.locator(".wishlist-section .product-card")).toHaveCount(1);
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator(".wishlist-section")).toContainText(
    "Latitude 5420",
  );
  await page.locator(".wishlist-section .card-wish").click();
  await expect(
    page.getByRole("heading", { name: "Your shortlist starts here." }),
  ).toBeVisible();
  await go("/products/hp-elitebook-840-g5");
  await expect(
    page.getByRole("heading", { name: "Recently Viewed", exact: true }),
  ).toBeVisible();
  pass(
    "Product specifications, gallery views, keyboard lightbox, zoom, contextual chat, persistent wishlist and recently viewed",
  );
  await page
    .getByRole("link", { name: "Prefer a form? Leave an enquiry" })
    .click();
  await expect(page.locator('input[name="product"]')).toHaveValue(
    "HP EliteBook 840 G5",
  );
  await page
    .getByRole("button", { name: "Submit enquiry", exact: true })
    .click();
  await expect(page.locator(".field-error")).toHaveCount(4);
  await page.locator('input[name="name"]').fill("Storefront verification");
  await page.locator('input[name="phone"]').fill("2025550123");
  await page.locator('input[name="email"]').fill(testEmail);
  await page
    .locator('textarea[name="message"]')
    .fill(
      "Automated verification of the demo enquiry flow. This test record is removed after verification.",
    );
  await page.locator('input[name="consent"]').check();
  expectedFailure = true;
  await page.route(
    "**/api/enquiries",
    (route) =>
      route.fulfill({
        status: 503,
        contentType: "application/json",
        body: JSON.stringify({
          error:
            "The test connection is unavailable. Your enquiry was not saved.",
        }),
      }),
    { times: 1 },
  );
  await page
    .getByRole("button", { name: "Submit enquiry", exact: true })
    .click();
  await expect(page.locator(".contact-form").getByRole("alert")).toContainText(
    "not saved",
  );
  await expect(page.locator(".form-success")).toHaveCount(0);
  expectedFailure = false;
  const ack = page.waitForResponse(
    (r) =>
      r.url().endsWith("/api/enquiries") && r.request().method() === "POST",
  );
  await page
    .getByRole("button", { name: "Submit enquiry", exact: true })
    .click();
  assert.equal((await ack).status(), 201);
  await expect(page.locator(".form-success")).toContainText(
    "Your enquiry is saved.",
  );
  const rows = await db
    .select()
    .from(enquiries)
    .where(eq(enquiries.email, testEmail));
  assert.equal(rows.length, 1);
  assert.equal(rows[0].product, "HP EliteBook 840 G5");
  await expect(page.locator(".form-success")).toContainText(
    `PC-${String(rows[0].id).padStart(5, "0")}`,
  );
  assert.equal(
    (
      await fetch(base + "/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "A" }),
      })
    ).status,
    422,
  );
  pass(
    "Form prefill, required fields, failed-submission feedback, genuine PostgreSQL write and matching reference",
  );
  await go("/faq");
  await page.locator(".faq-list summary").first().click();
  await expect(page.locator(".faq-list details").first()).toHaveAttribute(
    "open",
    "",
  );
  await page.locator(".faq-list summary").nth(1).click();
  await expect(page.locator(".faq-list details[open]")).toHaveCount(1);
  await go("/services");
  const serviceLinks = await page
    .locator(".service-card a")
    .evaluateAll((els) => els.map((a) => a.href));
  assert.equal(serviceLinks.length, 6);
  serviceLinks.forEach((u) => checkWhatsApp(u, "enquire about"));
  await go("/about");
  await page.getByRole("button", { name: "Next workspace image" }).click();
  await expect(page.locator(".about-gallery figcaption")).toContainText("2/3");
  pass(
    "FAQ expansion, six service enquiries and illustrative workspace gallery",
  );
  for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 620 ? 844 : 1000 });
    for (const path of [
      "/",
      "/products",
      "/products/dell-latitude-5420",
      "/contact",
      "/about",
      "/services",
      "/faq",
      "/privacy",
    ]) {
      await go(path);
      await page.evaluate(() => document.fonts.ready);
      const bounds = await page.evaluate(() => ({
        viewport: innerWidth,
        document: document.documentElement.scrollWidth,
      }));
      assert.ok(
        bounds.document <= bounds.viewport + 1,
        `Overflow ${width}px on ${path}: ${JSON.stringify(bounds)}`,
      );
      report.responsive.push({ width, path });
      if (path === "/" && [390, 1024, 1440].includes(width))
        await page.screenshot({ path: `${artifacts}/home-${width}.png` });
    }
    console.log("PASS responsive", width);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await go("/");
  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await expect(page.locator("dialog.mobile-dialog")).toBeVisible();
  await page
    .locator(".mobile-links")
    .getByRole("link", { name: "All Products", exact: true })
    .click();
  await expect(page).toHaveURL(/\/products$/);
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page
    .locator(".filter-dialog")
    .getByLabel("HP", { exact: true })
    .check();
  await page.getByRole("button", { name: "Show 2 matching products" }).click();
  await expect(page.locator(".catalogue-grid .product-card")).toHaveCount(2);
  await expect(page.locator("dialog")).toHaveCount(0);
  pass("Mobile menu, touch filter drawer and applied result count");
  pass(
    `${report.responsive.length} responsive page checks at all seven requested widths`,
  );
  assert.deepEqual(report.pageErrors, [], "No uncaught browser errors");
  assert.deepEqual(report.consoleErrors, [], "No unexpected console errors");
  pass("No unexpected browser console errors or uncaught page errors");
  report.result = "passed";
} catch (error) {
  report.result = "failed";
  report.failure = String(error);
  await page.screenshot({ path: `${artifacts}/failure.png` });
  console.error(error);
  process.exitCode = 1;
} finally {
  await db.delete(enquiries).where(eq(enquiries.email, testEmail));
  report.testEnquiryRemoved = true;
  await pool.end();
  await browser.close();
  report.finished = new Date().toISOString();
  await fs.writeFile(
    `${artifacts}/verification.json`,
    JSON.stringify(report, null, 2),
  );
  console.log(`Report: ${artifacts}/verification.json`);
}
