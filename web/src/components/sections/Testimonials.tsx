import type { Testimonial } from "@/sanity/types";

function Stars({ rating }: { rating: number }) {
  return (
    <p className="flex gap-0.5 text-elk-gold" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4" fill={i < rating ? "currentColor" : "none"} stroke="currentColor" aria-hidden="true">
          <path d="m10 1.8 2.5 5.1 5.6.8-4 4 .9 5.6-5-2.7-5 2.7.9-5.6-4-4 5.6-.8L10 1.8Z" />
        </svg>
      ))}
    </p>
  );
}

export default function Testimonials({
  testimonials,
  reviewsLink,
}: {
  testimonials: Testimonial[];
  reviewsLink?: string;
}) {
  if (testimonials.length === 0) return null;

  return (
    <section className="bg-elk-cream-mid px-6 py-24" aria-labelledby="reviews-heading">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-deep">Reviews</p>
          <h2 id="reviews-heading" className="mt-3 text-4xl font-bold">What Owners Say</h2>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.slice(0, 6).map((t) => (
            <li key={t._id} className="flex flex-col rounded-2xl border border-zinc-200 bg-white p-7 shadow-sm">
              {typeof t.rating === "number" && <Stars rating={t.rating} />}
              <blockquote className="mt-4 flex-1 leading-relaxed text-elk-body">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="mt-5 text-sm font-semibold text-elk-forest">
                {t.author}
                {t.dogName && <span className="font-normal text-zinc-600"> &middot; owner of {t.dogName}</span>}
              </p>
              {t.source && <p className="mt-0.5 text-xs text-zinc-500">Review on {t.source}</p>}
            </li>
          ))}
        </ul>

        {reviewsLink && (
          <p className="mt-10 text-center">
            <a
              href={reviewsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-elk-forest underline underline-offset-4 hover:text-elk-gold-deep"
            >
              Read all our reviews
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
