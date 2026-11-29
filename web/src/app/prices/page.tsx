import type { Metadata } from "next";
import Link from "next/link";
import { client } from "@/sanity/client";
import { priceListQuery } from "@/sanity/queries";
import type { PriceList, PriceRow } from "@/sanity/types";
import RichText from "@/components/ui/RichText";
import PriceEstimator from "@/components/ui/PriceEstimator";
import CtaBanner from "@/components/sections/CtaBanner";
import PawIcon from "@/components/ui/PawIcon";

export const metadata: Metadata = {
  title: "Prices",
  description:
    "Dog boarding and daycare prices at Elm Lodge Kennels near Wisbech, with a quick cost estimator for your dog's stay.",
  alternates: { canonical: "/prices" },
};

const isDaycare = (row: PriceRow) => /day\s*care/i.test(row.label ?? "");

/* Paw print that grows with the size band, so the cards read at a glance. */
function SizePaw({ index }: { index: number }) {
  const size = ["h-5 w-5", "h-6 w-6", "h-8 w-8", "h-10 w-10"][Math.min(index, 3)];
  return <PawIcon className={`${size} text-elk-gold`} />;
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0 text-elk-gold" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

/* "Per Day" / "Per Night" from the table title, so the cards match the client's wording. */
function unitFrom(title?: string) {
  const match = title?.match(/per\s+(day|night)/i);
  return match ? match[1].toLowerCase() : "day";
}

export default async function PricesPage() {
  const prices = await client.fetch<PriceList | null>(priceListQuery).catch(() => null);
  const rows = prices?.rows ?? [];
  const boarding = rows.filter((r) => !isDaycare(r));
  const daycare = rows.find(isDaycare);
  const unit = unitFrom(prices?.tableTitle);

  return (
    <div className="bg-elk-cream">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="bg-elk-forest px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">Clear, Simple Pricing</p>
          <h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">{prices?.title ?? "Our Prices"}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
            Boarding is priced per {unit}, based on the size of your dog. Medication is given at no extra charge.
          </p>
        </div>
      </div>

      {/* ── Boarding price cards ─────────────────────────────── */}
      <section className="px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-3xl font-bold text-elk-heading">Dog Boarding</h2>
            <p className="text-sm text-elk-body">Price per dog, per {unit}</p>
          </div>

          {boarding.length > 0 ? (
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {boarding.map((row, i) => (
                <li
                  key={row.label ?? i}
                  className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex h-10 items-end">
                    <SizePaw index={i} />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-elk-heading">{row.label}</h3>
                  <p className="mt-1 font-heading text-4xl font-bold text-elk-forest">
                    {row.price}
                    <span className="ml-1 font-body text-sm font-normal text-zinc-600">/ {unit}</span>
                  </p>
                  {row.notes && <p className="mt-3 text-xs leading-relaxed text-zinc-600">{row.notes}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 text-sm text-elk-body">
              Please{" "}
              <Link href="/contact-us" className="font-semibold text-elk-forest underline underline-offset-2">
                contact us
              </Link>{" "}
              for a quote.
            </p>
          )}

          {daycare && (
            <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-elk-gold/30 bg-elk-cream-mid px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-bold text-elk-heading">{daycare.label}</h3>
                <p className="mt-1 text-sm text-elk-body">
                  {daycare.notes ?? "Need somewhere for the day? Ask us about daycare."}
                </p>
              </div>
              <p className="font-heading text-3xl font-bold text-elk-forest">
                {daycare.price}
                <span className="ml-1 font-body text-sm font-normal text-zinc-600">/ day</span>
              </p>
            </div>
          )}
        </div>
      </section>

      {/* ── What's included + estimator ──────────────────────── */}
      <section className="bg-elk-cream-mid px-6 py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-deep">Every stay</p>
            <h2 className="mt-2 text-2xl font-bold">What&apos;s Included</h2>
            {prices?.mainContent?.length ? (
              <div className="mt-4 text-sm leading-relaxed text-elk-body">
                <RichText value={prices.mainContent} />
              </div>
            ) : (
              <ul className="mt-4 space-y-2.5 text-sm text-elk-body">
                {[
                  "Walks through our private walk area",
                  "Meals and treats",
                  "Regular checks throughout the day",
                  "Night security",
                  "Medication given if required",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-0.5"><IconCheck /></span>
                    {item}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-6 border-t border-zinc-200 pt-5 text-sm text-elk-body">
              Have a question about prices?{" "}
              <Link href="/faq" className="font-semibold text-elk-forest underline underline-offset-2">
                Read our FAQs
              </Link>
            </p>
          </div>

          <PriceEstimator rows={boarding} />
        </div>
      </section>

      <CtaBanner
        heading="Ready to book your dog's stay?"
        text="Send us your dates and we'll confirm availability and the exact price."
        buttonLabel="Check Availability"
      />
    </div>
  );
}
