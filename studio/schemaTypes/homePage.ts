import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  groups: [
    {name: 'hero', title: '1 · Hero'},
    {name: 'architecture', title: '2 · Welcome'},
    {name: 'features', title: '3 · Feature Cards'},
    {name: 'whatsapp', title: '4 · Included in Every Stay'},
    {name: 'cta', title: '5 · Call to Action'},
  ],
  fields: [
    /* ── Hero ──────────────────────────────────────────────── */
    defineField({
      name: 'heroHeadline',
      title: 'Headline',
      type: 'string',
      group: 'hero',
      initialValue: 'A Holiday Destination for Your Pet.',
      description: 'Large heading displayed over the hero photo.',
    }),
    defineField({
      name: 'heroSubtext',
      title: 'Subtext',
      type: 'text',
      rows: 2,
      group: 'hero',
      initialValue:
        'Family-run dog boarding in the Fenland countryside near Wisbech, with heated kennels, private walks and a secure exercise paddock.',
    }),

    /* ── Welcome ───────────────────────────────────────────── */
    defineField({
      name: 'architectureEyebrow',
      title: 'Eyebrow Label',
      type: 'string',
      group: 'architecture',
      initialValue: 'Welcome',
      description: 'Small gold label above the heading (e.g. "Welcome").',
    }),
    defineField({
      name: 'architectureHeading',
      title: 'Heading',
      type: 'string',
      group: 'architecture',
      initialValue: 'A Relaxed, Friendly Home from Home',
    }),
    defineField({
      name: 'architectureBody',
      title: 'Body Text',
      type: 'text',
      rows: 4,
      group: 'architecture',
      initialValue:
        "Elm Lodge is a family-run kennels in Elm, near Wisbech. Set in a peaceful spot away from busy main roads, our heated kennels and gardens give your dog a calm, relaxing stay while you're away.",
    }),
    defineField({
      name: 'architectureImage',
      title: 'Panel Image',
      type: 'image',
      group: 'architecture',
      description: 'Photo shown in the right panel of the Welcome section.',
      options: {hotspot: true},
    }),

    /* ── Feature Cards ──────────────────────────────────────── */
    defineField({
      name: 'countryLuxeHeading',
      title: 'Section Heading',
      type: 'string',
      group: 'features',
      initialValue: 'Life at Elm Lodge',
    }),
    defineField({
      name: 'countryLuxeSubtext',
      title: 'Section Subtext',
      type: 'string',
      group: 'features',
      initialValue:
        'Heated kennels, private walks and plenty of room to run.',
    }),
    defineField({
      name: 'featuresList',
      title: 'Feature Cards',
      type: 'array',
      of: [{type: 'feature'}],
      group: 'features',
      description: 'Up to 3 cards shown in the features grid (for example Private Walk, Exercise Paddock).',
    }),

    /* ── Included in Every Stay────────────────────────────────── */
    defineField({
      name: 'whatsappHeading',
      title: 'Heading',
      type: 'string',
      group: 'whatsapp',
      initialValue: 'Included in Every Stay',
    }),
    defineField({
      name: 'whatsappSubtext',
      title: 'Subtext',
      type: 'text',
      rows: 3,
      group: 'whatsapp',
      initialValue:
        "Every stay includes walks, meals and treats, regular checks through the day and night security. Food isn't supplied, so please bring your dog's usual food.",
    }),
    defineField({
      name: 'whatsappChecklist',
      title: 'Checklist Items',
      type: 'array',
      of: [{type: 'string'}],
      group: 'whatsapp',
      initialValue: ['Walks and off-lead play in our secure paddock', 'Medication given at no charge, including injections', 'Diabetic dogs welcome', 'Regular checks through the day and night security'],
    }),

    /* ── Call to Action ─────────────────────────────────────── */
    defineField({
      name: 'ctaHeading',
      title: 'Heading',
      type: 'string',
      group: 'cta',
      initialValue: 'Ready to Book a Stay?',
    }),
    defineField({
      name: 'ctaSubtext',
      title: 'Subtext',
      type: 'string',
      group: 'cta',
      initialValue: 'School holidays and Christmas get busy, so get in touch early to check your dates.',
    }),
  ],
  preview: {
    prepare() {
      return {title: 'Home Page'}
    },
  },
})
