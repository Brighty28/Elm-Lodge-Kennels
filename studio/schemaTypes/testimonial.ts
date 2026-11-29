import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Customer Reviews',
  type: 'document',
  fields: [
    defineField({
      name: 'quote',
      title: 'Review',
      type: 'text',
      rows: 4,
      validation: (r) => r.required().max(600),
    }),
    defineField({
      name: 'author',
      title: 'Customer Name',
      description: 'As the customer is happy to be named, e.g. "Sarah T."',
      type: 'string',
      validation: (r) => r.required(),
    }),
    defineField({name: 'dogName', title: "Dog's Name", type: 'string'}),
    defineField({
      name: 'rating',
      title: 'Star Rating',
      type: 'number',
      options: {list: [5, 4, 3, 2, 1]},
      validation: (r) => r.min(1).max(5).integer(),
    }),
    defineField({
      name: 'source',
      title: 'Where It Was Posted',
      type: 'string',
      options: {list: ['Google', 'Facebook', 'Email', 'Card or letter']},
    }),
    defineField({name: 'date', title: 'Date', type: 'date'}),
    defineField({
      name: 'featured',
      title: 'Show on Home Page',
      type: 'boolean',
      initialValue: true,
    }),
  ],
  orderings: [{title: 'Newest first', name: 'dateDesc', by: [{field: 'date', direction: 'desc'}]}],
  preview: {
    select: {title: 'author', subtitle: 'quote', dog: 'dogName'},
    prepare({title, subtitle, dog}) {
      return {title: dog ? `${title} (${dog})` : title, subtitle}
    },
  },
})
