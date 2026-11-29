import Link from "next/link";
import type { Metadata } from "next";
import { client } from "@/sanity/client";
import { siteSettingsQuery } from "@/sanity/queries";
import type { SiteSettings } from "@/sanity/types";
import { SITE_NAME } from "@/lib/site";

/*
  Privacy policy for the website and for customer records. Written for a
  small UK business under UK GDPR and the Data Protection Act 2018.
  The client should check it matches how they actually keep records
  (especially the retention periods) before the site goes live.
*/

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${SITE_NAME} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy-policy" },
};

const LAST_UPDATED = "29 November 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-bold text-elk-heading">{title}</h2>
      {children}
    </section>
  );
}

export default async function PrivacyPolicyPage() {
  const settings = await client.fetch<SiteSettings | null>(siteSettingsQuery).catch(() => null);
  const name = settings?.title ?? SITE_NAME;
  const address = settings?.address?.replace(/\s*\n\s*/g, ", ").trim();

  return (
    <div className="bg-elk-cream">
      <div className="bg-elk-forest px-6 py-16 text-white">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-elk-gold-light">Your Information</p>
          <h1 className="mt-2 text-4xl font-bold text-white sm:text-5xl">Privacy Policy</h1>
          <p className="mt-4 text-sm text-zinc-300">Last updated {LAST_UPDATED}</p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-12 px-6 py-16 text-sm leading-relaxed text-elk-body [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1.5">
        <Section title="Who we are">
          <p>
            {name} is a family-run dog boarding kennels in Elm, near Wisbech. We are the data controller for the
            personal information described in this policy, which means we decide how it is used and are responsible
            for looking after it.
          </p>
          <p>
            If you have any questions about this policy or your information, please contact us:
          </p>
          <ul>
            {address && <li>By post: {address}</li>}
            {settings?.email && (
              <li>
                By email: <a href={`mailto:${settings.email}`} className="font-semibold text-elk-forest underline underline-offset-2">{settings.email}</a>
              </li>
            )}
            {settings?.telephone && <li>By phone: {settings.telephone}</li>}
            {!settings?.email && !settings?.telephone && (
              <li>
                Through our <Link href="/contact-us" className="font-semibold text-elk-forest underline underline-offset-2">contact page</Link>
              </li>
            )}
          </ul>
        </Section>

        <Section title="What information we collect">
          <p><strong>When you send an enquiry</strong> through our website, we collect:</p>
          <ul>
            <li>your name, email address and, if you give it, your phone number</li>
            <li>the subject and message you write</li>
            <li>if you tell us, your drop-off and collection dates, the number of dogs, and their names and breeds</li>
          </ul>
          <p><strong>When you board your dog with us</strong>, we also keep:</p>
          <ul>
            <li>your address and an emergency contact</li>
            <li>your dog&apos;s details, vaccination records, medication, diet and any health or behaviour notes</li>
            <li>your vet&apos;s name and contact details</li>
            <li>details of your bookings and payments</li>
          </ul>
          <p>
            <strong>When you visit our website</strong>, our hosting provider automatically records basic technical
            information, such as your IP address, browser type and the pages requested, to keep the site running
            securely.
          </p>
        </Section>

        <Section title="How we use your information">
          <ul>
            <li>to reply to your enquiry and check availability for your dates</li>
            <li>to arrange your booking and look after your dog while they stay with us</li>
            <li>to contact you, or your emergency contact or vet, about your dog during their stay</li>
            <li>to keep the records we need for our animal boarding licence and for our accounts</li>
            <li>to keep our website secure and working properly</li>
          </ul>
          <p>We do not sell your information, and we do not use it for marketing unless you have asked us to.</p>
        </Section>

        <Section title="Our legal reasons for using your information">
          <ul>
            <li><strong>Contract:</strong> to reply to your enquiry and to provide the boarding you book with us.</li>
            <li><strong>Legal obligation:</strong> to keep the records our licensing council and HMRC require.</li>
            <li><strong>Legitimate interests:</strong> to keep our website secure and to contact you or your vet if your dog needs care.</li>
            <li><strong>Consent:</strong> for anything else we ask your permission for. You can withdraw consent at any time.</li>
          </ul>
        </Section>

        <Section title="Who we share it with">
          <p>We only share your information when we need to, with:</p>
          <ul>
            <li><strong>Your vet</strong>, or an emergency vet, if your dog needs treatment during their stay.</li>
            <li><strong>Our licensing council</strong>, if they ask to inspect our records.</li>
            <li>
              <strong>Service providers</strong> who run our website for us: Vercel (website hosting), Resend (sends
              enquiry form messages to our inbox) and Sanity (stores the content of our web pages). They only
              process your information on our instructions.
            </li>
          </ul>
          <p>
            Some of these providers are based in, or store information in, the United States. Where that happens,
            they protect it with safeguards approved under UK law, such as the UK Extension to the EU-US Data
            Privacy Framework or standard contractual clauses.
          </p>
        </Section>

        <Section title="How long we keep it">
          <ul>
            <li>Enquiries that don&apos;t lead to a booking: up to 12 months.</li>
            <li>Customer and dog records: for as long as you board with us, and then for up to 3 years after your last stay, as our licence requires.</li>
            <li>Booking and payment records: 6 years, for our accounts.</li>
          </ul>
          <p>After that, we securely delete or destroy the information.</p>
        </Section>

        <Section title="Cookies">
          <p>
            Our website does not use cookies for tracking or advertising. On pages that show a map, the map is
            loaded from OpenStreetMap, which receives your IP address so it can display the map.
          </p>
        </Section>

        <Section title="Your rights">
          <p>You have the right to:</p>
          <ul>
            <li>ask for a copy of the information we hold about you</li>
            <li>ask us to correct anything that is wrong or incomplete</li>
            <li>ask us to delete your information, where we don&apos;t need to keep it</li>
            <li>object to, or ask us to restrict, how we use it</li>
            <li>ask us to send your information to another organisation</li>
          </ul>
          <p>
            To use any of these rights, contact us using the details above. We will reply within one month, and
            there is normally no charge.
          </p>
        </Section>

        <Section title="Complaints">
          <p>
            If you are unhappy with how we have handled your information, please tell us first so we can put it
            right. You can also complain to the Information Commissioner&apos;s Office (ICO) at{" "}
            <a href="https://ico.org.uk/make-a-complaint/" className="font-semibold text-elk-forest underline underline-offset-2" rel="noopener noreferrer" target="_blank">
              ico.org.uk
            </a>{" "}
            or by calling 0303 123 1113.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            We may update this policy from time to time. The latest version will always be on this page, with the
            date it was last updated at the top.
          </p>
        </Section>
      </div>
    </div>
  );
}
