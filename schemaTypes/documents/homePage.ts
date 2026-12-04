import { defineArrayMember, defineField, defineType } from 'sanity';

import { normalizeHexColor } from '../../src/lib/color';
import { invalidFooterLinks } from '../../src/lib/footerLinks';

type Field = ReturnType<typeof defineField>;

const section = (name: string, title: string, fields: Field[]) =>
  defineField({
    name,
    title,
    type: 'object',
    options: { collapsible: true, collapsed: true },
    fields,
  });

// ─── Fields shared by sections ───────────────────────────────────────────────

const heading = (description?: string) =>
  defineField({
    name: 'heading',
    title: 'Heading',
    description,
    type: 'internationalizedArrayString',
  });

const HIDDEN_WHILE_EMPTY = 'The section is hidden on the site while this is empty. It is also the menu label.';

const subtitle = () =>
  defineField({
    name: 'subtitle',
    title: 'Subtitle',
    description: 'One short line under the heading. Search engines read it with the heading.',
    type: 'internationalizedArrayString',
  });

const body = () => defineField({ name: 'body', title: 'Body', type: 'internationalizedArrayText' });

const pictures = () =>
  defineField({
    name: 'pictures',
    title: 'Pictures',
    type: 'array',
    of: [defineArrayMember({ type: 'picture' })],
    options: { layout: 'grid' },
  });

const layout = () =>
  defineField({
    name: 'layout',
    title: 'Layout',
    type: 'string',
    options: {
      list: [
        { title: 'Normal: text on the left, pictures on the right', value: 'normal' },
        { title: 'Reversed: pictures on the left, text on the right', value: 'reversed' },
      ],
      layout: 'radio',
    },
    initialValue: 'normal',
  });

const backgroundColor = () =>
  defineField({
    name: 'backgroundColor',
    title: 'Background colour',
    description:
      'A colour code such as #efe3de. Leave empty for the default. Check that the text stays easy to read on it.',
    type: 'string',
    validation: (r) =>
      r.custom((value: string | undefined) =>
        !value || normalizeHexColor(value)
          ? true
          : 'Use a hex colour code: # followed by 3 or 6 characters from 0–9 and a–f, e.g. #efe3de.'
      ),
  });

const textColor = () =>
  defineField({
    name: 'textColor',
    title: 'Text colour',
    type: 'string',
    options: {
      list: [
        { title: 'Default', value: 'default' },
        { title: 'Black', value: 'black' },
        { title: 'White', value: 'white' },
      ],
      layout: 'radio',
      direction: 'horizontal',
    },
    initialValue: 'default',
  });

const items = () =>
  defineField({
    name: 'items',
    title: 'Items',
    type: 'array',
    of: [defineArrayMember({ type: 'eventItem' })],
  });

const cta = () => defineField({ name: 'cta', title: 'CTA Label', type: 'internationalizedArrayString' });

/** Text-and-pictures section: heading, subtitle, body, pictures, layout and
 *  colours, plus any `extra` fields. */
const contentSection = (name: string, title: string, extra: Field[] = []) =>
  section(name, title, [
    heading(HIDDEN_WHILE_EMPTY),
    subtitle(),
    body(),
    pictures(),
    layout(),
    ...extra,
    backgroundColor(),
    textColor(),
  ]);

/** List section: heading, subtitle, a list of dated items and colours. */
const eventsSection = (name: string, title: string) =>
  section(name, title, [heading(HIDDEN_WHILE_EMPTY), subtitle(), items(), backgroundColor(), textColor()]);

/** Section anchors a news button can jump to; ids match HomePage.astro. */
const NEWS_TARGETS = [
  { title: 'Upcoming events', value: 'upcoming-events' },
  { title: 'The space', value: 'space' },
  { title: 'Agenda', value: 'agenda' },
  { title: 'Ethos', value: 'ethos' },
  { title: 'About', value: 'about' },
  { title: 'Join', value: 'join' },
];

/** Scrolling one-line banner under the hero. */
const newsSection = () =>
  section('news', 'News', [
    defineField({
      name: 'active',
      title: 'Show the news banner',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'body',
      title: 'Text',
      description: 'One line. It scrolls from right to left under the hero.',
      type: 'internationalizedArrayString',
    }),
    defineField({
      name: 'ctaLabel',
      title: 'Button label',
      description: 'e.g. Uneix-te. Leave empty for no button.',
      type: 'internationalizedArrayString',
    }),
    defineField({
      name: 'ctaTarget',
      title: 'Button goes to',
      description: 'The button only shows if that section is on the page.',
      type: 'string',
      options: { list: NEWS_TARGETS },
    }),
    backgroundColor(),
    textColor(),
  ]);

// ─── Document ────────────────────────────────────────────────────────────────

// Field order is the order of the sections on the page.
export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    section('hero', 'Hero', [
      heading(),
      subtitle(),
      defineField({ name: 'lede', title: 'Lede', type: 'internationalizedArrayText' }),
      pictures(),
      backgroundColor(),
      textColor(),
    ]),
    newsSection(),
    eventsSection('upcomingEvents', 'Upcoming events'),
    contentSection('space', 'The space'),
    eventsSection('agenda', 'Agenda'),
    contentSection('ethos', 'Ethos'),
    contentSection('about', 'About'),
    contentSection('join', 'Join', [cta()]),
    section('footer', 'Footer', [
      defineField({
        name: 'links',
        title: 'Links',
        description:
          'One link per line, written as [Label](address). For example: [Instagram](https://instagram.com/somi.bcn) or [Email](mailto:hola@example.com).',
        type: 'text',
        rows: 5,
        validation: (r) =>
          r.custom((value: string | undefined) => {
            const bad = invalidFooterLinks(value);
            return bad.length === 0
              ? true
              : `These addresses are not valid: ${bad.join(', ')}. Use https://…, mailto:… or tel:….`;
          }),
      }),
    ]),
  ],
  preview: {
    prepare: () => ({ title: 'Home Page' }),
  },
});
