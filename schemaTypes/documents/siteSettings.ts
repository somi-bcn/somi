import { defineField, defineType } from 'sanity';

import { catalan } from '../objects/localized';

type IntlEntry = { language?: string; value?: string };

/** Warn per language when a translated text runs past `max` characters. */
const maxPerLanguage = (max: number, what: string) => (value: unknown) => {
  const long = Array.isArray(value) ? (value as IntlEntry[]).filter((e) => (e.value?.trim().length ?? 0) > max) : [];
  return long.length === 0
    ? true
    : `${what} is longer than ${max} characters in: ${long.map((e) => e.language).join(', ')}. Search engines cut it off.`;
};

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site Settings',
  type: 'document',
  groups: [
    { name: 'seo', title: 'Search & sharing', default: true },
    { name: 'place', title: 'Place & contact' },
  ],
  fields: [
    defineField({
      name: 'seoTitle',
      title: 'Page title',
      description:
        'Shown in the browser tab, in Google results and when the page is shared. Around 50–60 characters. Leave empty to use the hero heading.',
      type: 'internationalizedArrayString',
      group: 'seo',
      validation: (r) => r.custom(maxPerLanguage(60, 'The title')).warning(),
    }),
    defineField({
      name: 'seoDescription',
      title: 'Description',
      description:
        'The text under the title in Google results and in shared links. One or two sentences, 120–160 characters. Leave empty to use the start of the hero intro.',
      type: 'internationalizedArrayText',
      group: 'seo',
      validation: (r) => r.custom(maxPerLanguage(160, 'The description')).warning(),
    }),
    defineField({
      name: 'shareImage',
      title: 'Share image',
      description:
        'The picture shown when the page is shared on WhatsApp, Instagram, Facebook… It is cropped to 1200 × 630, so keep the subject in the middle. Leave empty to use the first hero picture.',
      type: 'picture',
      group: 'seo',
    }),
    defineField({
      name: 'address',
      title: 'Address',
      description: 'Full address on one line. Search engines use it to show Somi on maps.',
      type: 'string',
      group: 'place',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      group: 'place',
      validation: (r) => r.email(),
    }),
    defineField({
      name: 'instagram',
      title: 'Instagram URL',
      type: 'url',
      group: 'place',
    }),
  ],
  preview: {
    select: { title: 'seoTitle' },
    prepare: ({ title }: Record<string, unknown>) => ({ title: 'Site Settings', subtitle: catalan(title) }),
  },
});
