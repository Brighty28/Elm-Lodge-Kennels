import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { SanityImageSource } from "@sanity/image-url";
import { client } from "@/sanity/client";
import { pageBySlugQuery, priceListQuery } from "@/sanity/queries";
import type { Page, PriceList } from "@/sanity/types";
import { urlForImage } from "@/sanity/image";
import RichText from "@/components/ui/RichText";
import PawIcon from "@/components/ui/PawIcon";
import CtaBanner from "@/components/sections/CtaBanner";

export const metadata: Metadata = {
  title: "Facilities",
  description: "Undercover runs, a secure exercise paddock and private walks at Elm Lodge Kennels, near Wisbech.",
};

type Showcase = {
  title: string;
  description?: React.ReactNode;
  images: SanityImageSource[];
};

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Photo({ image, alt, sizes, className = "" }: { image: SanityImageSource; alt: string; sizes: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-elk-cream-mid shadow-sm ${className}`}>
      <Image
        src={urlForImage(image).width(1000).fit("max").url()}
        alt={alt}
        fill
        sizes={sizes}
        className="object-cover transition duration-500 hover:scale-[1.03]"
      />
    </div>
  );
}

/* One large photo with up to two smaller ones beside it. */
function PhotoGroup({ title, images }: { title: string; images: SanityImageSource[] }) {
  const [first, ...rest] = images.slice(0, 3);
  if (!first) return null;

  if (rest.length === 0) {
    return <Photo image={first} alt={title} sizes="(min-width: 1024px) 60vw, 100vw" className="aspect-[4/3]" />;
  }

  if (rest.length === 1) {
    return (
      <div className="grid grid-cols-2 gap-4">
        <Photo image={first} alt={`${title}, photo 1`} sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[3/4]" />
        <Photo image={rest[0]} alt={`${title}, photo 2`} sizes="(min-width: 1024px) 30vw, 50vw" className="aspect-[3/4]" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-4">
      <Photo image={first} alt={`${title}, photo 1`} sizes="(min-width: 1024px) 40vw, 66vw" className="col-span-2 row-span-2 aspect-[4/5]" />
      {rest.map((img, i) => (
        <Photo key={i} image={img} alt={`${title}, photo ${i + 2}`} sizes="(min-width: 1024px) 20vw, 33vw" className="h-full" />
      ))}
    </div>
  );
}

export default async function FacilitiesPage() {
  const [page, prices] = await Promise.all([
    client.fetch<Page | null>(pageBySlugQuery, { slug: "facilities" }),
    client.fetch<PriceList | null>(priceListQuery),
  ]);

  // Facilities (several photos each) come first; Features (one photo each) are the fallback.
  const showcase: Showcase[] = page?.facilities?.length
    ? page.facilities.map((f) => ({
        title: f.title ?? "",
        description: f.description?.length ? <RichText value={f.description} /> : undefined,
        images: f.images ?? [],
      }))
    : (page?.featuresList ?? []).map((f) => ({
        title: f.title ?? "",
        description: f.description?.length ? <RichText value={f.description} /> : undefined,
        images: f.image ? [f.image] : [],
      }));

  return (
    <div className="bg-elk-cream">
      {/* ── Header ───────────────────────────────────────────── */}
      <div className="bg-elk-forest px-6 py-16 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">Around Elm Lodge</p>
          <h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">{page?.title ?? "Our Facilities"}</h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-300">
            {page?.heroSubtext ?? "Take a look around Elm Lodge, from the undercover runs to the secure exercise paddock."}
          </p>

          {showcase.length > 1 && (
            <nav aria-label="Jump to a facility" className="mt-8 flex flex-wrap gap-2">
              {showcase.map((f) => (
                <a
                  key={f.title}
                  href={`#${slugify(f.title)}`}
                  className="rounded-full border border-white/25 px-4 py-2 text-xs font-semibold text-white transition hover:border-elk-gold-light hover:text-elk-gold-light"
                >
                  {f.title}
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>

      {page?.bodyText?.length ? (
        <div className="mx-auto max-w-3xl px-6 pt-16 text-elk-body">
          <RichText value={page.bodyText} />
        </div>
      ) : null}

      {/* ── Facilities, alternating sides ────────────────────── */}
      {showcase.map((f, i) => {
        const flip = i % 2 === 1;
        return (
          <section
            key={f.title || i}
            id={slugify(f.title)}
            className={`scroll-mt-24 px-6 py-16 ${flip ? "bg-elk-cream-mid" : ""}`}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-5">
              <div className={`lg:col-span-3 ${flip ? "lg:order-2" : ""}`}>
                <PhotoGroup title={f.title} images={f.images} />
              </div>
              <div className={`lg:col-span-2 ${flip ? "lg:order-1" : ""}`}>
                <p className="font-heading text-sm font-bold text-elk-gold">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-2 text-3xl font-bold text-elk-heading">{f.title}</h2>
                {f.description && <div className="mt-4 leading-relaxed text-elk-body">{f.description}</div>}
              </div>
            </div>
          </section>
        );
      })}

      {/* ── Prices ───────────────────────────────────────────── */}
      {prices?.rows?.length ? (
        <section className="px-6 py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-8 rounded-2xl bg-elk-forest p-8 text-white shadow-xl sm:p-10 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">Prices</p>
              <h2 className="mt-2 text-3xl font-bold">{prices.tableTitle ?? "Price List"}</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                Priced by the size of your dog. Medication is given at no extra charge.
              </p>
              <Link
                href="/prices"
                className="mt-6 inline-block rounded-lg bg-elk-rust px-6 py-3 text-sm font-semibold text-white transition hover:bg-elk-rust-dark"
              >
                Estimate Your Stay
              </Link>
            </div>
            <ul className="divide-y divide-white/10">
              {prices.rows.map((row, i) => (
                <li key={row.label ?? i} className="flex items-center justify-between gap-4 py-3">
                  <span className="flex items-center gap-3 text-sm text-zinc-200">
                    <PawIcon className="h-4 w-4 text-elk-gold-light" />
                    {row.label}
                  </span>
                  <span className="font-semibold text-white">{row.price}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <CtaBanner heading="Come and see us" text="Get in touch with your dates or any questions about your dog's stay." buttonLabel="Get in Touch" />
    </div>
  );
}
