import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { toPlainText } from "@portabletext/react";
import { client } from "@/sanity/client";
import { pageBySlugQuery } from "@/sanity/queries";
import type { Page } from "@/sanity/types";
import { urlForImage } from "@/sanity/image";
import RichText from "@/components/ui/RichText";
import CtaBanner from "@/components/sections/CtaBanner";

/*
  The Kennels page. It uses the "kennels" page in Sanity Studio:
  - Body Text: the first paragraph is the intro, the rest fill the cards
  - Content Panels: "The Kennel Features" becomes the feature list,
    "Opening Hours" sits beside it, and any others (e.g. price list) show further down
  - Features List: photos with "kennel" in the title go with the features list,
    the first two others go in the hero, and any more go in a gallery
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
const HOURS_PANEL = /hour/i;

const BTN_PRIMARY =
  "inline-flex items-center justify-center rounded-full bg-elk-forest px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-elk-forest-mid";
const BTN_OUTLINE =
  "inline-flex items-center justify-center rounded-full border border-elk-heading/30 px-5 py-2.5 text-sm font-semibold text-elk-heading transition hover:border-elk-heading hover:bg-elk-heading hover:text-white";

type Photo = NonNullable<Page["featuresList"]>[number];

/* Portrait photo with its title as a caption chip. The source photos are 3:4. */
function PortraitPhoto({
  photo,
  sizes,
  priority = false,
  className = "",
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!photo.image) return null;
  return (
    <figure className={`relative aspect-[3/4] overflow-hidden rounded-2xl bg-elk-cream-mid shadow-md ${className}`}>
      <Image
        src={urlForImage(photo.image).width(600).height(800).url()}
        alt={photo.title ?? "Elm Lodge Kennels"}
        fill
        sizes={sizes}
        className="object-cover"
        priority={priority}
      />
      {photo.title && (
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-elk-heading shadow-sm">
          {photo.title}
        </figcaption>
      )}
    </figure>
  );
}

export default async function KennelsPage() {
  const page = await client.fetch<Page | null>(pageBySlugQuery, { slug: "kennels" });

  const photos = (page?.featuresList ?? []).filter((f) => f.image);
  const kennelShots = photos.filter((f) => /kennel/i.test(f.title ?? "")).slice(0, 2);
  const guestShots = photos.filter((f) => !kennelShots.includes(f)).slice(0, 2);
  const morePhotos = photos.filter((f) => !kennelShots.includes(f) && !guestShots.includes(f));

  const [introBlock, ...moreBlocks] = page?.bodyText ?? [];
  const intro = page?.heroSubtext ?? (introBlock ? toPlainText([introBlock]) : DEFAULT_INTRO);
  const medicationText = moreBlocks.find((b) => /medication|injection/i.test(toPlainText([b])));
  const gardensText = moreBlocks.find((b) => /garden|paddock/i.test(toPlainText([b])));

  const panels = page?.contentPanels ?? [];
  const featuresPanel = panels.find((p) => FEATURES_PANEL.test(p.heading ?? ""));
  const hoursPanel = panels.find((p) => HOURS_PANEL.test(p.heading ?? ""));
  const otherPanels = panels.filter((p) => p !== featuresPanel && p !== hoursPanel);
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
              <Link href="/contact-us" className={BTN_PRIMARY}>
                Enquire Now
              </Link>
              <Link href="/prices" className={`${BTN_OUTLINE} px-7 py-3.5`}>
                View Prices
              </Link>
            </div>
          </div>

          {guestShots.length > 0 && (
            <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4 sm:gap-6">
              {guestShots.map((photo, i) => (
                <PortraitPhoto
                  key={photo.title ?? i}
                  photo={photo}
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  priority
                  className={i === 1 ? "mt-10" : "mb-10"}
                />
              ))}
            </div>
          )}
        </div>

        <div className="mx-auto mt-14 grid max-w-6xl gap-6 lg:grid-cols-[1fr_1.4fr]">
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
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <span className="text-sm text-elk-body">Any questions?</span>
              <Link href="/faq" className={BTN_OUTLINE}>
                Read Our FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Kennel features + medication + gardens + hours ──── */}
      <section className="bg-elk-cream-mid px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-2">
          {/* Kennel features */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-7">
            {kennelShots.length > 0 && (
              <div className={`grid gap-4 ${kennelShots.length > 1 ? "grid-cols-2" : "mx-auto max-w-xs"}`}>
                {kennelShots.map((photo, i) => (
                  <PortraitPhoto key={photo.title ?? i} photo={photo} sizes="(min-width: 1024px) 25vw, 50vw" />
                ))}
              </div>
            )}
            <h2 className="mt-7 text-xl font-bold text-elk-heading">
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

          <div className="flex flex-col gap-6">
            {/* Medication */}
            <div className="flex gap-4 rounded-2xl bg-elk-forest p-7 text-white shadow-sm">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6 shrink-0 text-elk-gold-light" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7ZM7 10l7 7" />
              </svg>
              <div>
                <h2 className="text-lg font-bold">Medication at No Charge</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  {medicationText
                    ? toPlainText([medicationText]).replace(/^["“]|["”]$/g, "")
                    : "We can administer injections if required, and there is no charge for giving any kind of medication to your dog."}{" "}
                  Diabetic dogs are welcome.
                </p>
              </div>
            </div>

            {/* Gardens & paddock */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
              <h2 className="text-xl font-bold text-elk-heading">Gardens & Exercise Paddock</h2>
              <p className="mt-3 text-sm leading-relaxed text-elk-body">
                {gardensText
                  ? toPlainText([gardensText])
                  : "Our kennels are set in our gardens. A walk through the gardens takes you to reception and on to our exercise paddock, which is securely fenced so your dog can run and play off the lead."}
              </p>
              <Link href="/facilities" className={`${BTN_OUTLINE} mt-5`}>
                See Our Facilities
              </Link>
            </div>

            {/* Opening hours */}
            {hoursPanel && (
              <div className="flex flex-1 flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
                <h2 className="text-xl font-bold text-elk-heading">{hoursPanel.heading}</h2>
                <div className="mt-3 text-sm text-elk-body">
                  <RichText value={hoursPanel.content} />
                </div>
                <div className="mt-auto pt-5">
                  <Link href="/contact-us" className={BTN_OUTLINE}>
                    Contact Us
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── A Day at Elm Lodge ───────────────────────────────── */}
      <section className="bg-elk-cream px-6 py-16">
        <div className="mx-auto max-w-6xl rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
          <div className="flex items-center gap-2 text-elk-gold">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-5 w-5" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2" />
            </svg>
            <h2 className="text-xl font-bold text-elk-heading">A Day at Elm Lodge</h2>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {schedule.map((item) => (
              <div key={item.heading} className="border-l-2 border-elk-gold/40 pl-4">
                <p className="text-sm font-semibold text-elk-gold-deep">{item.heading}</p>
                <p className="mt-1 text-sm leading-relaxed text-elk-body">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── More photos (any not already shown above) ───────── */}
      {morePhotos.length > 0 && (
        <section id="gallery" className="scroll-mt-28 bg-elk-cream-mid px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="mb-8 text-center text-3xl font-bold text-elk-heading">More from the Kennels</h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {morePhotos.map((photo, i) => (
                <PortraitPhoto key={photo.title ?? i} photo={photo} sizes="(min-width: 640px) 25vw, 50vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Other Sanity panels (e.g. price list) ───────────── */}
      {otherPanels.length > 0 && (
        <section className="bg-elk-cream px-6 pt-4 pb-0">
          <div className={`mx-auto grid gap-6 ${otherPanels.length > 1 ? "max-w-6xl sm:grid-cols-2" : "max-w-6xl"}`}>
            {otherPanels.map((panel, i) => (
              <div key={panel.heading ?? i} className="rounded-2xl border border-zinc-200 bg-white p-7 text-sm shadow-sm">
                <h2 className="text-xl font-bold text-elk-heading">{panel.heading}</h2>
                <div className="mt-3 text-elk-body">
                  <RichText value={panel.content} />
                </div>
                {/price/i.test(panel.heading ?? "") && (
                  <Link href="/prices" className={`${BTN_OUTLINE} mt-5`}>
                    Estimate Your Stay
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}
