"use client";
import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Send,
  Check,
  AlertCircle,
  LoaderCircle,
  ArrowRight,
  LockKeyhole,
} from "lucide-react";
import { products, productName } from "@/data/products";
import { whatsappUrl } from "@/data/store";
import { WhatsAppIcon } from "./Shared";
export default function ContactForm({
  initialProduct = "",
}: {
  initialProduct?: string;
}) {
  const searchParams = useSearchParams();
  const prefilledProduct =
    initialProduct || (searchParams.get("product") || "").slice(0, 160);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    setError("");
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (k: string) => String(data.get(k) || "").trim();
    const payload = {
      name: value("name"),
      phone: value("phone"),
      email: value("email"),
      product: value("product"),
      message: value("message"),
      website: value("website"),
      consent: data.get("consent") === "on",
    };
    const found: Record<string, string> = {};
    if (payload.name.length < 2)
      found.name = "Please enter your full name (at least two characters).";
    if (
      !/^[+\d\s()-]+$/.test(payload.phone) ||
      !/^\d{10,15}$/.test(payload.phone.replace(/\D/g, ""))
    )
      found.phone = "Enter a phone number with 10–15 digits.";
    if (payload.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email))
      found.email = "Please enter a valid email address.";
    if (payload.message.length < 6 || payload.message.length > 2000)
      found.message = "Write a message between 6 and 2,000 characters.";
    if (!payload.consent)
      found.consent = "Please confirm your consent before submitting.";
    setErrors(found);
    if (Object.keys(found).length) {
      const field = form.elements.namedItem(
        Object.keys(found)[0],
      ) as HTMLElement | null;
      field?.focus();
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const saved = await response.json();
      if (!response.ok || !saved.saved || !saved.reference)
        throw new Error(
          saved.error || "Your enquiry was not saved. Please try again.",
        );
      setReference(saved.reference);
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "Unable to connect. Your enquiry has not been confirmed; please try again or contact the store directly.",
      );
    } finally {
      setBusy(false);
    }
  }
  if (reference)
    return (
      <div className="form-success" role="status">
        <span className="large-icon">
          <Check size={30} />
        </span>
        <div className="micro-label">ENQUIRY RECORDED</div>
        <h2>Your enquiry is saved.</h2>
        <p>
          Reference <strong>{reference}</strong>
        </p>
        <p>
          Your details have been saved to the store enquiry database. No email
          or WhatsApp message has been sent automatically.
        </p>
        <a
          className="btn btn-primary"
          href={whatsappUrl(
            `Hello Yogesh Computers, I have saved an enquiry with reference ${reference} and would like to discuss it.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Continue on WhatsApp
        </a>
        <button
          type="button"
          className="text-link"
          onClick={() => {
            setReference("");
            setError("");
            setErrors({});
          }}
        >
          Write another enquiry
          <ArrowRight size={14} />
        </button>
      </div>
    );
  const err = (key: string) =>
    errors[key] ? (
      <small className="field-error" id={`error-${key}`}>
        {errors[key]}
      </small>
    ) : null;
  return (
    <form className="contact-form" noValidate onSubmit={submit}>
      <div className="form-heading">
        <div className="micro-label">STORE ENQUIRY</div>
        <h2>Leave us a message</h2>
        <p>Tell us what you’re looking for. Fields marked * are required.</p>
      </div>
      <div className="form-grid">
        <label className="form-field">
          Full name *
          <input
            name="name"
            autoComplete="name"
            placeholder="Your full name"
            maxLength={100}
            required
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "error-name" : undefined}
          />
          {err("name")}
        </label>
        <label className="form-field">
          Phone number *
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Your mobile number"
            maxLength={24}
            required
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? "error-phone" : undefined}
          />
          {err("phone")}
        </label>
        <label className="form-field">
          Email <span className="optional">(optional)</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            maxLength={254}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "error-email" : undefined}
          />
          {err("email")}
        </label>
        <label className="form-field">
          Interested product <span className="optional">(optional)</span>
          <input
            key={prefilledProduct}
            name="product"
            list="product-options"
            defaultValue={prefilledProduct}
            placeholder="Choose or enter a model"
            maxLength={160}
          />
          <datalist id="product-options">
            {products.map((p) => (
              <option key={p.slug} value={productName(p)} />
            ))}
          </datalist>
        </label>
        <label className="form-field span-two">
          Your message *
          <textarea
            name="message"
            placeholder="Share your requirements, budget or a question about a product…"
            rows={5}
            maxLength={2000}
            required
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "error-message" : undefined}
          />
          {err("message")}
        </label>
      </div>
      <div className="form-trap" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={!!errors.consent}
        />
        <span>
          I agree to my enquiry details being stored so the store can respond,
          as described in the{" "}
          <Link href="/privacy" target="_blank">
            Privacy Policy
          </Link>
          .
        </span>
      </label>
      {err("consent")}
      {error && (
        <div className="form-error" role="alert">
          <AlertCircle size={17} />
          {error}
        </div>
      )}
      <button className="btn btn-primary" type="submit" disabled={busy}>
        {busy ? (
          <>
            <LoaderCircle className="spin" size={16} />
            Saving enquiry…
          </>
        ) : (
          <>
            Submit enquiry
            <Send size={15} />
          </>
        )}
      </button>
      <p className="form-footnote">
        <LockKeyhole size={12} />
        An enquiry is not an order or a reservation.
      </p>
    </form>
  );
}
