import { defineField, defineType } from 'sanity';

import { catalan, hasSomeLocale } from './localized';

/** An uploaded image with translated alt text. */
export const picture = defineType({
  name: 'picture',
  title: 'Picture',
  type: 'image',
  options: { hotspot: true },
  fields: [
    defineField({
      name: 'alt',
      title: 'Alt text',
      description: 'Describe what the picture shows, for people using screen readers and for search engines.',
      type: 'internationalizedArrayString',
      validation: (r) => r.custom((value) => (hasSomeLocale(value) ? true : 'Add alt text in at least one language.')),
    }),
  ],
  preview: {
    select: { alt: 'alt', media: 'asset' },
    prepare: ({ alt, media }: Record<string, unknown>) => ({
      title: catalan(alt) ?? 'Picture without alt text',
      media: media as never,
    }),
  },
});
