import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { toPlainText } from "@portabletext/react";
import { client } from "@/sanity/client";
import { pageBySlugQuery } from "@/sanity/queries";
import type { Page } from "@/sanity/types";
import { urlForImage } from "@/sanity/image";
import RichText from "@/components/ui/RichText";

/*
  The Kennels page. It uses the "kennels" page in Sanity Studio:
  - Body Text: the first paragraph is the intro, the rest fill the cards
  - Content Panels: "The Kennel Features" becomes the feature list; any other
    panels (price list, opening hours) show under "Good to Know"
  - Features List: the photos and captions for the gallery
  Text written here is only a fallback for fields left empty in Studio.
*/

export const metadata: Metadata = {
  title: "Our Kennels",
  description:
    "Heated, homely dog kennels in Elm, near Wisbech, set in peaceful gardens with a secure exercise paddock. Medication given at no charge.",
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold">
      {children}
    </p>
  );
}

function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4 shrink-0 text-elk-gold">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}

const DEFAULT_INTRO =
  "Elm Lodge is a very special place with a relaxed, friendly atmosphere and that personal touch, so our dog guests feel right at home.";

const DEFAULT_FEATURES = [
  "Radiator heating for a constant warm temperature",
  "Double glazed windows and doors",
  "Relaxing music to help dogs settle",
  "A dedicated member of staff to look after your dog",
];

const DEFAULT_SCHEDULE = [
  {
    heading: "Walks & Play",
    body: "Walks through our private walk area and off-lead time in the securely fenced exercise paddock.",
  },
  {
    heading: "Mealtimes",
    body: "Meals and treats through the day. Food isn't supplied, so please bring your dog's usual food.",
  },
  {
    heading: "Medication",
    body: "Medication given if required, including injections, at no extra charge. Diabetic dogs welcome.",
  },
  {
    heading: "Checks & Security",
    body: "Regular checks throughout the day, and night security once everyone has settled.",
  },
];

const DEFAULT_CHECKLIST = [
  "Your dog's vaccination card, including kennel cough",
  "Enough of your dog's usual food for the stay",
  "Any medication, labelled with the dose and timings",
  "Your vet's name and phone number",
  "An emergency contact while you're away",
  "A favourite blanket or toy to help them settle",
];

const DEFAULT_NOTICE =
  "All dogs must be fully vaccinated, including kennel cough, before they stay with us. Please bring your dog's vaccination card when you drop off.";

const FEATURES_PANEL = /feature/i;

export default async function KennelsPage() {
  const page = await client.fetch<Page | null>(pageBySlugQuery, { slug: "kennels" });

  const photos = (page?.featuresList ?? []).filter((f) => f.image);
  const heroPhoto = photos.find((f) => /single|kennel/i.test(f.title ?? "")) ?? photos[0];
  const roomPhoto = photos.find((f) => /double/i.test(f.title ?? "")) ?? photos[1];

  const [introBlock, ...moreBlocks] = page?.bodyText ?? [];
  const intro = page?.heroSubtext ?? (introBlock ? toPlainText([introBlock]) : DEFAULT_INTRO);
  const medicationText = moreBlocks.find((b) => /medication|injection/i.test(toPlainText([b])));
  const gardensText = moreBlocks.find((b) => /garden|paddock/i.test(toPlainText([b])));

  const panels = page?.contentPanels ?? [];
  const featuresPanel = panels.find((p) => FEATURES_PANEL.test(p.heading ?? ""));
  const otherPanels = panels.filter((p) => p !== featuresPanel);
  const featureItems = featuresPanel?.content?.length
    ? featuresPanel.content.map((b) => toPlainText([b])).filter(Boolean)
    : DEFAULT_FEATURES;

  const schedule = page?.dailySchedule?.length ? page.dailySchedule : DEFAULT_SCHEDULE;
  const checklist = page?.stayChecklist?.length ? page.stayChecklist : DEFAULT_CHECKLIST;

  return (
    <div>
      {/* ── Hero split ──────────────────────────────────────── */}
      <section className="bg-elk-cream px-6 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Dog Boarding near Wisbech</Eyebrow>
            <h1 className="mt-3 text-balance text-5xl font-bold leading-tight text-elk-heading">
              {page?.title && page.title !== "Kennels" ? page.title : "Our Kennels"}
            </h1>
            <p className="mt-5 max-w-lg leading-relaxed text-elk-body">{intro}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact-us"
                className="rounded-full bg-elk-forest px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-elk-forest-mid"
              >
                Enquire Now
              </Link>
              <Link
                href="#gallery"
                className="rounded-full border border-elk-heading/30 px-7 py-3.5 text-sm font-semibold text-elk-heading transition hover:border-elk-heading"
              >
                View Photos
              </Link>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-elk-cream-mid shadow-xl">
            {heroPhoto?.image && (
              <Image
                src={urlForImage(heroPhoto.image).width(800).height(600).url()}
                alt={heroPhoto.title ?? "One of our boarding kennels"}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            )}
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Booking requirements notice */}
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-amber-800">
              Booking Requirements
            </p>
            <p className="mt-2 text-sm leading-relaxed text-amber-900">
              {page?.bookingNotice ?? DEFAULT_NOTICE}
            </p>
          </div>

          {/* Before your stay checklist */}
          <div id="before-your-stay" className="scroll-mt-28 rounded-xl border border-zinc-200 bg-white px-6 py-5">
            <h2 className="text-xl font-bold">Before Your Stay</h2>
            <p className="mt-1 text-sm text-elk-body">Please bring or arrange the following for drop-off:</p>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-elk-body">
                  <span className="mt-0.5"><IconCheck /></span>
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-zinc-600">
              Questions? See our <Link href="/faq" className="font-semibold text-elk-forest underline underline-offset-2">FAQs</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* ── Feature cards row 1 ─────────────────────────────── */}
      <section className="bg-elk-cream-mid px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {/* Kennel features */}
          <div className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
            {roomPhoto?.image && (
              <div className="relative aspect-video w-full">
                <Image
                  src={urlForImage(roomPhoto.image).width(600).height(338).url()}
                  alt={roomPhoto.title ?? "Inside one of our kennels"}
                  fill
                  sizes="(min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
            <div className="p-7">
              <h2 className="text-xl font-bold text-elk-heading">
                {featuresPanel?.heading ?? "The Kennel Features"}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {featureItems.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-elk-body">
                    <span className="mt-0.5"><IconCheck /></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Medication */}
          <div className="flex flex-col justify-center rounded-2xl bg-elk-forest p-8 text-white shadow-sm">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="mb-4 h-8 w-8 text-elk-gold-light" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7ZM7 10l7 7" />
            </svg>
            <h2 className="text-xl font-bold">Medication at No Charge</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {medicationText
                ? toPlainText([medicationText]).replace(/^["“]|["”]$/g, "")
                : "We can administer injections if required, and there is no charge for giving any kind of medication to your dog."}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">Diabetic dogs are welcome.</p>
          </div>
        </div>
      </section>

      {/* ── Feature cards row 2 ─────────────────────────────── */}
      <section className="bg-elk-cream px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2">
          {/* Gardens & paddock */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
            <h2 className="text-xl font-bold text-elk-heading">Gardens & Exercise Paddock</h2>
            <p className="mt-3 text-sm leading-relaxed text-elk-body">
              {gardensText
                ? toPlainText([gardensText])
                : "Our kennels are set in our gardens. A walk through the gardens takes you to reception and on to our exercise paddock, which is securely fenced so your dog can run and play off the lead."}
            </p>
            <Link
              href="/facilities"
              className="mt-5 inline-block text-sm font-semibold text-elk-forest underline underline-offset-2"
            >
              See our facilities
            </Link>
          </div>

          {/* A Day at Elm Lodge */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
            <div className="mb-1 flex items-center gap-2 text-elk-gold">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
              </svg>
              <h2 className="text-xl font-bold text-elk-heading">A Day at Elm Lodge</h2>
            </div>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {schedule.map((item) => (
                <div key={item.heading}>
                  <p className="text-xs font-semibold text-elk-gold">{item.heading}</p>
                  <p className="mt-1 text-xs leading-relaxed text-elk-body">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Gallery ─────────────────────────────────────────── */}
      {photos.length > 0 && (
        <section id="gallery" className="scroll-mt-28 bg-elk-cream-mid px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-10 text-center">
              <h2 className="text-4xl font-bold text-elk-heading">Inside the Kennels</h2>
              <p className="mt-2 text-sm text-elk-body">A few of our guests, and the kennels waiting for yours.</p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {photos.map((f, i) => (
                <figure key={f.title ?? i}>
                  <div className="relative aspect-square overflow-hidden rounded-2xl">
                    <Image
                      src={urlForImage(f.image!).width(400).height(400).url()}
                      alt={f.title ?? `Kennel photo ${i + 1}`}
                      fill
                      sizes="(min-width: 640px) 25vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-xs leading-relaxed text-elk-body">
                    <span className="font-semibold text-elk-heading">{f.title}</span>
                    {f.description?.length ? ` · ${toPlainText(f.description)}` : null}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Good to know (other Sanity panels: prices, hours) ── */}
      {otherPanels.length > 0 && (
        <section className="bg-elk-cream px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-elk-heading">Good to Know</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {otherPanels.map((panel, i) => (
                <div key={panel.heading ?? i} className="rounded-2xl border border-zinc-200 bg-white p-7 text-sm shadow-sm">
                  <h3 className="text-lg font-bold text-elk-heading">{panel.heading}</h3>
                  <div className="mt-3 text-elk-body">
                    <RichText value={panel.content} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm">
              <Link href="/prices" className="font-semibold text-elk-forest underline underline-offset-2">
                Work out the cost of a stay
              </Link>
            </p>
          </div>
        </section>
      )}

      {/* ── Dark CTA ─────────────────────────────────────────── */}
      <section className="bg-elk-forest px-6 py-20 text-center text-white">
        <h2 className="text-4xl font-bold">Ready to Book a Stay?</h2>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-zinc-300">
          Get in touch with your dates and we&apos;ll let you know what&apos;s available.
        </p>
        <Link
          href="/contact-us"
          className="mt-8 inline-block rounded-full border border-elk-gold-light px-8 py-3.5 text-sm font-semibold text-elk-gold-light transition hover:border-elk-gold hover:bg-elk-gold hover:text-white"
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
}
