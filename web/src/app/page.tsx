import Image from "next/image";
import Link from "next/link";
import { client } from "@/sanity/client";
import { homePageQuery, siteSettingsQuery, testimonialsQuery } from "@/sanity/queries";
import type { HomePage, SiteSettings, Testimonial } from "@/sanity/types";
import TrustStrip from "@/components/sections/TrustStrip";
import Testimonials from "@/components/sections/Testimonials";
import Hero from "@/components/layout/Hero";
import { urlForImage } from "@/sanity/image";

/* ── inline icons ──────────────────────────────────────────── */
function IconThermometer() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
      <path strokeLinecap="round" strokeLinejoin="round"
        d="M9 3h6M9 7.5h6M9 12h4m-1 0v5m0 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
    </svg>
  );
}
function IconHeat() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
      <rect x="2" y="7" width="5" height="10" rx="1" />
      <rect x="9.5" y="7" width="5" height="10" rx="1" />
      <rect x="17" y="7" width="5" height="10" rx="1" />
    </svg>
  );
}
function IconFloor() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7">
      <line x1="2" y1="6" x2="22" y2="6" strokeLinecap="round" />
      <line x1="2" y1="12" x2="22" y2="12" strokeLinecap="round" />
      <line x1="2" y1="18" x2="22" y2="18" strokeLinecap="round" />
      <line x1="7" y1="3" x2="3" y2="21" strokeLinecap="round" />
      <line x1="13" y1="3" x2="9" y2="21" strokeLinecap="round" />
      <line x1="19" y1="3" x2="15" y2="21" strokeLinecap="round" />
    </svg>
  );
}
function IconCheck() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5 shrink-0 text-elk-gold">
      <path strokeLinecap="round" strokeLinejoin="round" d="m5 13 4 4L19 7" />
    </svg>
  );
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold">
      {children}
    </p>
  );
}

const CARD_ICONS = [<IconThermometer key={0} />, <IconHeat key={1} />, <IconFloor key={2} />];

const DEFAULT_FEATURES = [
  {
    icon: <IconThermometer />,
    title: "Heated Kennels",
    desc: "Radiator heating keeps the kennels at a constant warm temperature, with double glazed windows and doors.",
  },
  {
    icon: <IconHeat />,
    title: "Secure Exercise Paddock",
    desc: "A securely fenced paddock where dogs can run and play off the lead.",
  },
  {
    icon: <IconFloor />,
    title: "Private Walks",
    desc: "Regular walks through our private walk area in the countryside around Elm.",
  },
];

const DEFAULT_CHECKLIST = [
  "Walks and off-lead play in our secure paddock",
  "Medication given at no charge, including injections",
  "Diabetic dogs welcome",
  "Regular checks through the day and night security",
];

export default async function Home() {
  const [home, settings, testimonials] = await Promise.all([
    client.fetch<HomePage | null>(homePageQuery),
    client.fetch<SiteSettings | null>(siteSettingsQuery).catch(() => null),
    client.fetch<Testimonial[]>(testimonialsQuery).catch(() => []),
  ]);

  const sanityFeatures = home?.featuresList ?? [];
  const checklist = home?.whatsappChecklist?.length ? home.whatsappChecklist : DEFAULT_CHECKLIST;

  return (
    <div>
      {/* 1. Full-bleed hero */}
      <Hero
        headline={home?.heroHeadline}
        subtext={home?.heroSubtext}
      />

      <TrustStrip settings={settings} testimonials={testimonials} />

      {/* 2. Architecture of Calm */}
      <section className="bg-elk-cream px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>{home?.architectureEyebrow ?? "Welcome"}</Eyebrow>
          <h2 className="mt-3 max-w-lg text-4xl font-bold text-elk-heading">
            {home?.architectureHeading ?? "A Relaxed, Friendly Home from Home"}
          </h2>
          <div className="mt-10 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm sm:flex">
            <div className="flex-1 p-8 sm:p-10">
              <p className="leading-relaxed text-elk-body">
                {home?.architectureBody ??
                  "Elm Lodge is a family-run kennels in Elm, near Wisbech. Set in a peaceful spot away from busy main roads, our heated kennels and gardens give your dog a calm, relaxing stay while you're away."}
              </p>
            </div>
            <div className="relative w-64 shrink-0 overflow-hidden bg-elk-cream-mid max-sm:hidden">
              {home?.architectureImage ? (
                <Image
                  src={urlForImage(home.architectureImage).width(256).height(256).url()}
                  alt="Elm Lodge Kennels facility"
                  fill
                  sizes="256px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center p-8">
                  <p className="text-center font-heading text-xl font-bold text-elk-forest opacity-40">
                    Elm Lodge<br />Kennels
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Feature cards */}
      <section className="bg-elk-cream-mid px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-4xl font-bold text-elk-heading">
              {home?.countryLuxeHeading ?? "Life at Elm Lodge"}
            </h2>
            <p className="mt-3 italic text-elk-gold">
              {home?.countryLuxeSubtext ??
                "Heated kennels, private walks and plenty of room to run."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sanityFeatures.length > 0
              ? sanityFeatures.slice(0, 3).map((f, i) => {
                  const desc = (() => {
                    const block = f.description?.[0];
                    if (!block || !("children" in block)) return "";
                    return (block as { children: Array<{ text?: string }> }).children
                      .map((c) => c.text ?? "")
                      .join("");
                  })();
                  return (
                    <div key={f.title ?? i} className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm">
                      {f.image ? (
                        <div className="relative aspect-[4/3] w-full">
                          <Image
                            src={urlForImage(f.image).width(500).height(375).url()}
                            alt={f.title ?? ""}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-36 items-center justify-center bg-elk-cream-mid text-elk-gold">
                          {CARD_ICONS[i] ?? CARD_ICONS[0]}
                        </div>
                      )}
                      <div className="p-7">
                        <h3 className="text-lg font-bold text-elk-heading">{f.title}</h3>
                        {desc && <p className="mt-2 text-sm leading-relaxed text-elk-body">{desc}</p>}
                      </div>
                    </div>
                  );
                })
              : DEFAULT_FEATURES.map((card) => (
                  <div key={card.title} className="rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
                    <div className="text-elk-gold">{card.icon}</div>
                    <h3 className="mt-4 text-lg font-bold text-elk-heading">{card.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-elk-body">{card.desc}</p>
                  </div>
                ))
            }
          </div>
        </div>
      </section>

      {/* 4. Included in every stay (Studio fields are still named "whatsapp…") */}
      <section className="bg-elk-cream px-6 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
          {/* Medication highlight */}
          <div className="rounded-3xl bg-elk-forest p-10 text-white shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">No Extra Charge</p>
            <p className="mt-4 font-heading text-3xl font-bold leading-snug text-elk-heading-dark">
              &ldquo;We can administer injections if required, and there is no charge for giving any kind of medication to your dog.&rdquo;
            </p>
            <p className="mt-5 text-sm text-zinc-300">Diabetic dogs welcome.</p>
          </div>

          {/* Text */}
          <div>
            <h2 className="text-4xl font-bold text-elk-heading">
              {home?.whatsappHeading ?? "Included in Every Stay"}
            </h2>
            <p className="mt-4 leading-relaxed text-elk-gold">
              {home?.whatsappSubtext ??
                "Every stay includes walks, meals and treats, regular checks through the day and night security. Food isn't supplied, so please bring your dog's usual food."}
            </p>
            <ul className="mt-6 space-y-3">
              {checklist.map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-elk-body">
                  <IconCheck />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Customer reviews (hidden until reviews are added in Sanity) */}
      <Testimonials testimonials={testimonials} reviewsLink={settings?.reviewsLink} />

      {/* 5. CTA */}
      <section className="bg-elk-cream px-6 py-24 text-center">
        <h2 className="text-4xl font-bold text-elk-heading">
          {home?.ctaHeading ?? "Ready to Book a Stay?"}
        </h2>
        <p className="mt-3 italic text-elk-gold">
          {home?.ctaSubtext ??
            "School holidays and Christmas get busy, so get in touch early to check your dates."}
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/contact-us"
            className="rounded-full bg-elk-forest px-8 py-3.5 text-sm font-semibold text-white transition hover:bg-elk-forest-mid"
          >
            Enquire About a Stay
          </Link>
          <Link
            href="/prices"
            className="rounded-full border border-elk-gold px-8 py-3.5 text-sm font-semibold text-elk-gold transition hover:bg-elk-gold hover:text-white"
          >
            View Rates
          </Link>
        </div>
      </section>
    </div>
  );
}
