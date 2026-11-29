"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Props = {
  thankYouSlug?: string;
  subjects?: string[];
};

const DEFAULT_SUBJECTS = [
  "General Enquiry",
  "Boarding Availability",
  "Daycare",
  "Pricing",
  "Other",
];

const MAX_MESSAGE = 2000;

const field =
  "w-full rounded-lg border border-zinc-200 bg-white px-4 py-3 text-sm text-elk-forest placeholder:text-zinc-400 focus:border-elk-forest focus:outline-none focus:ring-1 focus:ring-elk-forest";
const label =
  "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500";
const optional = <span className="font-normal normal-case tracking-normal text-zinc-400">(optional)</span>;

export default function ContactForm({ thankYouSlug, subjects }: Props) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [arrival, setArrival] = useState("");
  const subjectOptions = subjects?.length ? subjects : DEFAULT_SUBJECTS;
  const today = new Date().toISOString().slice(0, 10);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Your message didn't send. Please try again.");
      }
      router.push(thankYouSlug ? `/${thankYouSlug}` : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your message didn't send. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className={label}>Your Name</label>
          <input id="contact-name" name="name" required autoComplete="name" placeholder="John Doe" className={field} />
        </div>
        <div>
          <label htmlFor="contact-email" className={label}>Email Address</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="john@example.com"
            className={field}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className={label}>Phone {optional}</label>
          <input id="contact-phone" name="phone" type="tel" autoComplete="tel" className={field} />
        </div>
        <div>
          <label htmlFor="contact-subject" className={label}>Subject</label>
          <select id="contact-subject" name="subject" required className={field}>
            <option value="">Select an option</option>
            {subjectOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="rounded-xl border border-zinc-200 p-5">
        <legend className="px-2 text-xs font-semibold uppercase tracking-wide text-elk-gold-deep">
          Planning a stay? {optional}
        </legend>
        <p className="mb-4 text-xs text-zinc-500">
          Tell us your dates and dogs so we can check availability in one reply.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-arrival" className={label}>Drop-off date</label>
            <input
              id="contact-arrival"
              name="arrival"
              type="date"
              min={today}
              value={arrival}
              onChange={(e) => setArrival(e.target.value)}
              className={field}
            />
          </div>
          <div>
            <label htmlFor="contact-departure" className={label}>Collection date</label>
            <input id="contact-departure" name="departure" type="date" min={arrival || today} className={field} />
          </div>
          <div>
            <label htmlFor="contact-dogs" className={label}>Number of dogs</label>
            <select id="contact-dogs" name="dogCount" className={field} defaultValue="">
              <option value="">Select</option>
              {["1", "2", "3", "4", "5+"].map((n) => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="contact-dog-details" className={label}>Names and breeds</label>
            <input
              id="contact-dog-details"
              name="dogDetails"
              maxLength={300}
              placeholder="e.g. Bella, Labrador"
              className={field}
            />
          </div>
        </div>
      </fieldset>

      <div>
        <label htmlFor="contact-comment" className={label}>Your Message</label>
        <textarea
          id="contact-comment"
          name="comment"
          required
          rows={5}
          maxLength={MAX_MESSAGE}
          placeholder="Tell us about your dog's needs, diet or medication…"
          className={field}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-700">{error}</p>
      )}

      <p className="text-xs leading-relaxed text-zinc-600">
        We only use your details to reply to your enquiry. See our{" "}
        <Link href="/privacy-policy" className="font-semibold text-elk-forest underline underline-offset-2">privacy policy</Link>.
      </p>

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-elk-forest px-8 py-3 text-sm font-semibold text-white transition hover:bg-elk-forest-mid disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
