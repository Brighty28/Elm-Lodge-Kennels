import type { SiteSettings, Testimonial } from "@/sanity/types";

type Item = { title: string; detail: string; icon: React.ReactNode };

const iconClass = "h-6 w-6 shrink-0 text-elk-gold";

const IconShield = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={iconClass} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="m9 12 2 2 4-4" />
  </svg>
);
const IconStar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={iconClass} aria-hidden="true">
    <path strokeLinejoin="round" d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
  </svg>
);
const IconHome = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={iconClass} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 11 12 4l9 7M5 10v10h14V10M10 20v-5h4v5" />
  </svg>
);
const IconPaddock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={iconClass} aria-hidden="true">
    <path strokeLinecap="round" d="M3 20h18M5 20V9M12 20V9M19 20V9M3 12h18M3 16h18" />
  </svg>
);
const IconPill = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className={iconClass} aria-hidden="true">
    <rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" />
    <path strokeLinecap="round" d="m9.5 9.5 5 5" />
  </svg>
);

export default function TrustStrip({
  settings,
  testimonials,
}: {
  settings: SiteSettings | null;
  testimonials: Testimonial[];
}) {
  const items: Item[] = [];

  if (settings?.licenseNumber || settings?.starRating) {
    items.push({
      icon: <IconShield />,
      title: settings.starRating ? `${settings.starRating}-star licensed kennels` : "Fully licensed",
      detail: [settings.licensingAuthority, settings.licenseNumber && `Licence ${settings.licenseNumber}`]
        .filter(Boolean)
        .join(" · ") || "Licensed animal boarding",
    });
  }

  const rated = testimonials.filter((t) => typeof t.rating === "number");
  if (rated.length > 0) {
    const avg = rated.reduce((sum, t) => sum + (t.rating ?? 0), 0) / rated.length;
    items.push({
      icon: <IconStar />,
      title: `Rated ${avg.toFixed(1)} out of 5`,
      detail: `From ${rated.length} customer review${rated.length === 1 ? "" : "s"}`,
    });
  }

  if (settings?.establishedYear) {
    items.push({
      icon: <IconHome />,
      title: `Family-run since ${settings.establishedYear}`,
      detail: `${new Date().getFullYear() - settings.establishedYear} years caring for dogs`,
    });
  } else {
    items.push({ icon: <IconHome />, title: "Family-run", detail: "A personal touch for every guest" });
  }

  items.push({ icon: <IconPaddock />, title: "Secure exercise paddock", detail: "Fenced for off-lead play" });
  items.push({ icon: <IconPill />, title: "Medication at no charge", detail: "Including injections" });

  return (
    <section aria-label="Why owners trust us" className="border-b border-zinc-200 bg-white px-6 py-8">
      <ul className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.slice(0, 4).map((item) => (
          <li key={item.title} className="flex items-start gap-3">
            {item.icon}
            <div>
              <p className="text-sm font-semibold text-elk-forest">{item.title}</p>
              <p className="mt-0.5 text-xs text-zinc-600">{item.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
