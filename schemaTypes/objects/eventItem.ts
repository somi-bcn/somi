import { defineField, defineType } from 'sanity';

import { catalan, hasSomeLocale } from './localized';

/** One entry in the Upcoming events or Agenda list. */
export const eventItem = defineType({
  name: 'eventItem',
  title: 'Item',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (r) => r.custom((value) => (hasSomeLocale(value) ? true : 'Add a title in at least one language.')),
    }),
    defineField({
      name: 'date',
      title: 'Date',
      type: 'date',
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'internationalizedArrayText',
    }),
    defineField({
      name: 'price',
      title: 'Price',
      description: 'e.g. 15€ or Gratuït. Fill one language if it is the same in all three.',
      type: 'internationalizedArrayString',
    }),
  ],
  preview: {
    select: { title: 'title', date: 'date' },
    prepare: ({ title, date }: Record<string, unknown>) => ({
      title: catalan(title) ?? 'Untitled',
      subtitle: date as string | undefined,
    }),
  },
});
