import { defineField, defineType } from 'sanity';

import { catalan, hasSomeLocale } from './localized';

/** Days of the week, Monday first; values match AgendaSection.astro. */
export const WEEKDAYS = [
  { title: 'Monday', value: 'monday' },
  { title: 'Tuesday', value: 'tuesday' },
  { title: 'Wednesday', value: 'wednesday' },
  { title: 'Thursday', value: 'thursday' },
  { title: 'Friday', value: 'friday' },
  { title: 'Saturday', value: 'saturday' },
  { title: 'Sunday', value: 'sunday' },
];

/** One weekly activity in the Agenda: it happens every week on its day. */
export const agendaItem = defineType({
  name: 'agendaItem',
  title: 'Weekly activity',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'internationalizedArrayString',
      validation: (r) => r.custom((value) => (hasSomeLocale(value) ? true : 'Add a title in at least one language.')),
    }),
    defineField({
      name: 'day',
      title: 'Day of the week',
      type: 'string',
      options: { list: WEEKDAYS, layout: 'radio', direction: 'horizontal' },
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      description: 'Short: it shows inside the day’s column. e.g. 18–20 h, with Jen.',
      type: 'internationalizedArrayText',
    }),
  ],
  preview: {
    select: { title: 'title', day: 'day' },
    prepare: ({ title, day }: Record<string, unknown>) => ({
      title: catalan(title) ?? 'Untitled',
      subtitle: WEEKDAYS.find((d) => d.value === day)?.title,
    }),
  },
});
