import { and, count, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { enquiries } from "@/db/schema";

export const dynamic = "force-dynamic";
export async function POST(request: Request) {
  const fail = (error: string, status: number) =>
    Response.json(
      { error },
      { status, headers: { "Cache-Control": "no-store" } },
    );
  if (request.headers.get("sec-fetch-site") === "cross-site")
    return fail("Please submit the form from our website.", 403);
  if (!request.headers.get("content-type")?.includes("application/json"))
    return fail("Please submit a valid enquiry form.", 415);
  if (Number(request.headers.get("content-length") || 0) > 16000)
    return fail("Your message is too long.", 413);
  let body: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 16000) return fail("Your message is too long.", 413);
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed))
      return fail("Invalid form.", 400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail("Please submit a valid enquiry form.", 400);
  }
  const text = (key: string) =>
    typeof body[key] === "string" ? (body[key] as string).trim() : "";
  const name = text("name"),
    phone = text("phone"),
    digits = phone.replace(/\D/g, ""),
    email = text("email"),
    product = text("product"),
    message = text("message");
  if (text("website")) return fail("This enquiry could not be accepted.", 400);
  if (name.length < 2 || name.length > 100)
    return fail("Enter your full name (2–100 characters).", 422);
  if (
    !/^[+0-9\s()-]+$/.test(phone) ||
    digits.length < 10 ||
    digits.length > 15 ||
    phone.length > 24
  )
    return fail("Enter a valid phone number with 10–15 digits.", 422);
  if (
    email &&
    (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  )
    return fail("Enter a valid email address or leave it blank.", 422);
  if (message.length < 6 || message.length > 2000 || product.length > 160)
    return fail("Write a message between 6 and 2,000 characters.", 422);
  if (body.consent !== true)
    return fail("Please consent to storing your enquiry details.", 422);
  try {
    const [recent] = await db
      .select({ total: count() })
      .from(enquiries)
      .where(
        and(
          eq(enquiries.phone, digits),
          gte(enquiries.createdAt, new Date(Date.now() - 15 * 60 * 1000)),
        ),
      );
    if (recent.total >= 4)
      return fail(
        "Several enquiries have already been saved for this number. Please try again in 15 minutes or contact the store by phone.",
        429,
      );
    const [entry] = await db
      .insert(enquiries)
      .values({
        name,
        phone: digits,
        email: email || null,
        product: product || null,
        message,
      })
      .returning({ id: enquiries.id });
    return Response.json(
      { saved: true, reference: `PC-${String(entry.id).padStart(5, "0")}` },
      { status: 201, headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return fail(
      "Your enquiry could not be saved. Please try again or contact the store on WhatsApp.",
      503,
    );
  }
}
