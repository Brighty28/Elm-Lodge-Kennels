/*
  Starter FAQs shown until FAQs are added in Sanity Studio. Answers are
  based on what the site already says; the client should check and replace
  them with their own wording in Studio (FAQs).
*/
export type DefaultFaq = {
  question: string;
  answer: string;
  link?: { href: string; label: string };
};

export const DEFAULT_FAQS: DefaultFaq[] = [
  {
    question: "What vaccinations does my dog need?",
    answer:
      "All dogs must be fully up to date with their vaccinations, including kennel cough. Please bring your dog's vaccination card when you drop off. If you're not sure your dog is covered, give us a call before you book.",
  },
  {
    question: "What should I bring for my dog's stay?",
    answer:
      "Your vaccination card, enough of your dog's usual food (we don't supply food), any medication with clear instructions, your vet's details and an emergency contact. A favourite blanket or toy can help your dog settle.",
    link: { href: "/kennels#before-your-stay", label: "See the full checklist" },
  },
  {
    question: "Can you give my dog medication?",
    answer:
      "Yes. We can give medication, including injections, and there is no charge for doing so. Please make sure it is clearly labelled with the dose and timings.",
  },
  {
    question: "Will my dog get exercise?",
    answer:
      "Yes. Our exercise paddock is securely fenced, so dogs can run and play off the lead safely.",
    link: { href: "/facilities", label: "See our facilities" },
  },
  {
    question: "How much does a stay cost?",
    answer:
      "Prices are per day and depend on the size of your dog. Discounts are available for multiple pets.",
    link: { href: "/prices", label: "View prices and estimate a stay" },
  },
  {
    question: "When can I drop off and collect my dog?",
    answer:
      "Drop-offs and collections are during our opening hours, so our guests stay calm and settled.",
    link: { href: "/contact-us", label: "See opening hours" },
  },
  {
    question: "How do I book?",
    answer:
      "Call us, or send an enquiry with your dates and we'll confirm availability. We recommend booking early for school holidays and Christmas.",
    link: { href: "/contact-us", label: "Send an enquiry" },
  },
];
