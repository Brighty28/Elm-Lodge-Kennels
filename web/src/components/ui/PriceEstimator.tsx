"use client";

import { useId, useState } from "react";
import Link from "next/link";
import type { PriceRow } from "@/sanity/types";

type Rate = { label: string; amount: number };

/* Turn "£15.00" or "15" into 15; rows without a usable price are skipped. */
function parseRates(rows: PriceRow[] | undefined): Rate[] {
  return (rows ?? []).flatMap((row) => {
    const amount = Number.parseFloat((row.price ?? "").replace(/[^0-9.]/g, ""));
    return row.label && Number.isFinite(amount) && amount > 0 ? [{ label: row.label, amount }] : [];
  });
}

const money = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

const field =
  "w-full rounded-lg border border-zinc-200 bg-white px-3 py-2.5 text-sm text-elk-forest focus:border-elk-forest focus:outline-none focus:ring-1 focus:ring-elk-forest";

export default function PriceEstimator({ rows }: { rows?: PriceRow[] }) {
  const rates = parseRates(rows);
  const id = useId();
  const defaultRate = rates.find((r) => /medium/i.test(r.label))?.label ?? rates[0]?.label ?? "";
  const [dogs, setDogs] = useState<string[]>([defaultRate]);
  const [days, setDays] = useState(7);

  if (rates.length === 0) return null;

  const perDay = dogs.reduce((sum, label) => sum + (rates.find((r) => r.label === label)?.amount ?? 0), 0);
  const total = perDay * days;

  return (
    <section aria-labelledby={`${id}-title`} className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-deep">Plan your stay</p>
      <h2 id={`${id}-title`} className="mt-2 text-2xl font-bold">Estimate the cost</h2>

      <div className="mt-6 space-y-4">
        {dogs.map((label, i) => (
          <div key={i} className="flex items-end gap-3">
            <div className="flex-1">
              <label htmlFor={`${id}-dog-${i}`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500">
                Dog {i + 1}
              </label>
              <select
                id={`${id}-dog-${i}`}
                value={label}
                onChange={(e) => setDogs((d) => d.map((v, j) => (j === i ? e.target.value : v)))}
                className={field}
              >
                {rates.map((r) => (
                  <option key={r.label} value={r.label}>
                    {r.label} ({money.format(r.amount)})
                  </option>
                ))}
              </select>
            </div>
            {dogs.length > 1 && (
              <button
                type="button"
                onClick={() => setDogs((d) => d.filter((_, j) => j !== i))}
                className="mb-0.5 rounded-full px-3 py-2 text-xs font-semibold text-zinc-600 hover:bg-zinc-100 hover:text-elk-forest"
                aria-label={`Remove dog ${i + 1}`}
              >
                Remove
              </button>
            )}
          </div>
        ))}

        {dogs.length < 5 && (
          <button
            type="button"
            onClick={() => setDogs((d) => [...d, defaultRate])}
            className="text-sm font-semibold text-elk-forest underline underline-offset-4 hover:text-elk-gold-deep"
          >
            + Add another dog
          </button>
        )}

        <div>
          <label htmlFor={`${id}-days`} className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-zinc-500">
            Number of days
          </label>
          <input
            id={`${id}-days`}
            type="number"
            min={1}
            max={60}
            value={days}
            onChange={(e) => setDays(Math.min(60, Math.max(1, Number(e.target.value) || 1)))}
            className={`${field} max-w-32`}
          />
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-elk-cream p-5" aria-live="polite">
        <p className="text-sm text-elk-body">
          {money.format(perDay)} a day &times; {days} day{days === 1 ? "" : "s"}
        </p>
        <p className="mt-1 font-heading text-3xl font-bold text-elk-forest">{money.format(total)}</p>
        <p className="mt-2 text-xs leading-relaxed text-zinc-600">
          An estimate only. {dogs.length > 1 && "Multi-pet discounts are applied when we confirm your booking. "}
          We&apos;ll confirm the exact price when you enquire.
        </p>
      </div>

      <Link
        href="/contact-us"
        className="mt-6 inline-block rounded-full bg-elk-forest px-7 py-3 text-sm font-semibold text-white transition hover:bg-elk-forest-mid"
      >
        Check availability
      </Link>
    </section>
  );
}
