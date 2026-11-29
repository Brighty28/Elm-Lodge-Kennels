import { NextResponse } from "next/server";
import { client } from "@/sanity/client";
import { contactRecipientQuery } from "@/sanity/queries";

type ContactRequestBody = {
  name?: string;
  email?: string;
  phone?: string;
  subject?: string;
  comment?: string;
  arrival?: string;
  departure?: string;
  dogCount?: string;
  dogDetails?: string;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const MAX_MESSAGE = 2000;
const MAX_SHORT = 200;

const clean = (value: unknown, max = MAX_SHORT) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const ukDate = (iso: string) => {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
};

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as ContactRequestBody;

  const name = clean(body.name);
  const email = clean(body.email);
  const phone = clean(body.phone, 40);
  const subject = clean(body.subject, 80);
  const comment = typeof body.comment === "string" ? body.comment.trim() : "";
  const arrival = clean(body.arrival, 10);
  const departure = clean(body.departure, 10);
  const dogCount = clean(body.dogCount, 2);
  const dogDetails = clean(body.dogDetails, 300);

  if (!name || !email || !comment) {
    return NextResponse.json({ error: "Please complete your name, email and message." }, { status: 400 });
  }
  if (!EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (comment.length > MAX_MESSAGE) {
    return NextResponse.json(
      { error: `Please keep your message under ${MAX_MESSAGE} characters.` },
      { status: 400 },
    );
  }
  if ((arrival && !DATE_REGEX.test(arrival)) || (departure && !DATE_REGEX.test(departure))) {
    return NextResponse.json({ error: "Please check the dates you entered." }, { status: 400 });
  }
  if (arrival && departure && departure < arrival) {
    return NextResponse.json({ error: "Your collection date is before your drop-off date." }, { status: 400 });
  }

  // The recipient is always looked up on the server, never taken from the
  // request, so the form can't be used to send email to arbitrary addresses.
  const settings = await client
    .fetch<{ recipientEmailAddress?: string; emailSubject?: string } | null>(contactRecipientQuery)
    .catch(() => null);
  const recipient = settings?.recipientEmailAddress || process.env.CONTACT_FORM_RECIPIENT;
  const apiKey = process.env.RESEND_API_KEY;

  if (!recipient || !apiKey) {
    console.error("Contact form is not configured: missing recipient or RESEND_API_KEY.");
    return NextResponse.json(
      { error: "Sorry, the form isn't working right now. Please call or email us instead." },
      { status: 500 },
    );
  }

  const stayLines = [
    arrival && `Drop-off: ${ukDate(arrival)}`,
    departure && `Collection: ${ukDate(departure)}`,
    dogCount && `Number of dogs: ${dogCount}`,
    dogDetails && `Dogs: ${dogDetails}`,
  ].filter(Boolean);

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    phone && `Phone: ${phone}`,
    subject && `Subject: ${subject}`,
    stayLines.length ? `\n${stayLines.join("\n")}` : "",
    `\n${comment}`,
  ]
    .filter(Boolean)
    .join("\n");

  const baseSubject = settings?.emailSubject || "New enquiry from elmlodgekennels.co.uk";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FORM_SENDER ?? "no-reply@elmlodgekennels.co.uk",
      to: recipient,
      reply_to: email,
      subject: subject ? `${baseSubject}: ${subject}` : baseSubject,
      text,
    }),
  });

  if (!res.ok) {
    console.error("Failed to send contact form email", await res.text());
    return NextResponse.json({ error: "Your message didn't send. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
