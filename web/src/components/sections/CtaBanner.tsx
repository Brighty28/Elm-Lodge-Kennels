import Link from "next/link";

type Props = {
  heading?: string;
  text?: string;
  buttonLabel?: string;
  href?: string;
};

/* Compact forest-green call-to-action card with a single button. */
export default function CtaBanner({
  heading = "Ready to book your dog's stay?",
  text = "School holidays and Christmas get busy, so get in touch early to check your dates.",
  buttonLabel = "Enquire Now",
  href = "/contact-us",
}: Props) {
  return (
    <section className="px-6 py-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 rounded-2xl bg-elk-forest px-8 py-8 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <h2 className="text-2xl font-bold text-white">{heading}</h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">{text}</p>
        </div>
        <Link
          href={href}
          className="shrink-0 self-start rounded-lg bg-elk-rust px-6 py-3 text-sm font-semibold text-white transition hover:bg-elk-rust-dark sm:self-auto"
        >
          {buttonLabel}
        </Link>
      </div>
    </section>
  );
}
