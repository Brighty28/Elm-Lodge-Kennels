import Link from "next/link";
import type { Metadata } from "next";
import { toPlainText } from "@portabletext/react";
import { client } from "@/sanity/client";
import { faqsQuery } from "@/sanity/queries";
import type { Faq } from "@/sanity/types";
import RichText from "@/components/ui/RichText";
import JsonLd from "@/components/ui/JsonLd";
import { DEFAULT_FAQS } from "@/lib/faqs";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about boarding your dog at Elm Lodge Kennels near Wisbech: vaccinations, what to bring, medication, exercise, prices and drop-off times.",
  alternates: { canonical: "/faq" },
};

type Item = {
  key: string;
  question: string;
  body: React.ReactNode;
  plain: string;
};

export default async function FaqPage() {
  const faqs = await client.fetch<Faq[]>(faqsQuery).catch(() => []);

  const items: Item[] = faqs.length
    ? faqs.map((f) => ({
        key: f._id,
        question: f.question,
        body: f.answer ? <RichText value={f.answer} /> : null,
        plain: f.answer ? toPlainText(f.answer) : "",
      }))
    : DEFAULT_FAQS.map((f) => ({
        key: f.question,
        question: f.question,
        plain: f.answer,
        body: (
          <>
            <p>{f.answer}</p>
            {f.link && (
              <p className="mt-3">
                <Link href={f.link.href} className="font-semibold text-elk-forest underline underline-offset-4 hover:text-elk-gold-deep">
                  {f.link.label}
                </Link>
              </p>
            )}
          </>
        ),
      }));

  return (
    <div className="bg-elk-cream">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((i) => ({
            "@type": "Question",
            name: i.question,
            acceptedAnswer: { "@type": "Answer", text: i.plain },
          })),
        }}
      />

      <div className="bg-elk-forest px-6 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">Help</p>
          <h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">Frequently Asked Questions</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
            Everything you need to know before your dog&apos;s first stay with us.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 py-16">
        <div className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
          {items.map((item, i) => (
            <details key={item.key} className="group" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-heading text-lg font-semibold text-elk-forest hover:bg-elk-cream/60 [&::-webkit-details-marker]:hidden">
                {item.question}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  className="h-5 w-5 shrink-0 text-elk-gold transition group-open:rotate-45"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" d="M12 5v14M5 12h14" />
                </svg>
              </summary>
              <div className="px-6 pb-6 text-sm leading-relaxed text-elk-body">{item.body}</div>
            </details>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-elk-forest p-8 text-center text-white">
          <h2 className="text-2xl font-bold">Still have a question?</h2>
          <p className="mt-2 text-sm text-zinc-300">We&apos;re happy to help. Get in touch and we&apos;ll reply within 24 hours.</p>
          <Link
            href="/contact-us"
            className="mt-6 inline-block rounded-full border border-elk-gold-light px-8 py-3 text-sm font-semibold text-elk-gold-light transition hover:border-elk-gold hover:bg-elk-gold hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
