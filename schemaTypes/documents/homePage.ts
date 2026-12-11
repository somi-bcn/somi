import { defineArrayMember, defineField, defineType } from 'sanity';

import { BRAND_COLOR_OPTIONS, normalizeHexColor } from '../../src/lib/color';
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

const body = () =>
  defineField({
    name: 'body',
    title: 'Body',
    description:
      'To explain a word on hover, write it between double asterisks followed by the explanation in brackets, e.g. **tendresa radical**(l’art de triar la cura per sobre de la violència).',
    type: 'internationalizedArrayText',
  });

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

const items = (type: 'eventItem' | 'agendaItem') =>
  defineField({
    name: 'items',
    title: type === 'agendaItem' ? 'Weekly activities' : 'Events',
    type: 'array',
    of: [defineArrayMember({ type })],
  });

const cta = () => defineField({ name: 'cta', title: 'CTA Label', type: 'internationalizedArrayString' });

const brandColor = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: 'string',
    options: { list: BRAND_COLOR_OPTIONS, layout: 'radio', direction: 'horizontal' },
    initialValue: 'default',
  });

const MARKDOWN_HELP =
  'Write **bold**, *italic*, __underlined__ and links as [label](https://…). A blank line starts a new paragraph; lines starting with "- " make a list.';

/** Join: heading, body, and a second text block (eye-catching title and
 *  markdown text) where the other sections have pictures. */
const joinSection = () =>
  section('join', 'Join', [
    heading(HIDDEN_WHILE_EMPTY),
    subtitle(),
    body(),
    defineField({
      name: 'aside',
      title: 'Second text block',
      description: 'Sits next to the body, where other sections show pictures.',
      type: 'object',
      fields: [
        defineField({
          name: 'heading',
          title: 'Title',
          description:
            'Shown bold to catch the eye. Put *asterisks* around a few words to underline them with a hand-drawn stroke, e.g. Fes-te *sòcia* de Somi.',
          type: 'internationalizedArrayString',
        }),
        defineField({
          name: 'body',
          title: 'Text',
          description: MARKDOWN_HELP,
          type: 'internationalizedArrayText',
        }),
        brandColor('textColor', 'Text colour', 'Colour of this block’s title and text. Check that it stays easy to read.'),
      ],
    }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      options: {
        list: [
          { title: 'Normal: body on the left, second block on the right', value: 'normal' },
          { title: 'Reversed: second block on the left, body on the right', value: 'reversed' },
        ],
        layout: 'radio',
      },
      initialValue: 'normal',
    }),
    cta(),
    backgroundColor(),
    textColor(),
  ]);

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

/** List section: heading, subtitle, a list of items and colours. Upcoming
 *  events holds dated events; Agenda holds weekly activities by weekday. */
const eventsSection = (name: string, title: string, type: 'eventItem' | 'agendaItem') =>
  section(name, title, [heading(HIDDEN_WHILE_EMPTY), subtitle(), items(type), backgroundColor(), textColor()]);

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

/** Studio check for the footer's markdown link fields. */
const linksValid = (value: string | undefined) => {
  const bad = invalidFooterLinks(value);
  return bad.length === 0
    ? true
    : `These addresses are not valid: ${bad.join(', ')}. Use https://…, mailto:… or tel:….`;
};

/** Longest hero lede. Past ~250 characters it no longer fits the first
 *  screen of a small phone with the news banner; the page then scrolls. */
const HERO_LEDE_MAX = 800;

// ─── Document ────────────────────────────────────────────────────────────────

// Field order is the order of the sections on the page.
export const homePage = defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    section('hero', 'Hero', [
      heading(
        'Put *asterisks* around a few words to show them in pink hand-drawn letters, e.g. Un espai per a la *tendresa radical* al Raval.'
      ),
      subtitle(),
      defineField({
        name: 'lede',
        title: 'Lede',
        description: `An intro of a few sentences, at most ${HERO_LEDE_MAX} characters. Under about 250 characters, the hero and the news banner fit on the first screen of a phone.`,
        type: 'internationalizedArrayText',
        validation: (r) =>
          r.custom((value) => {
            const long = Array.isArray(value)
              ? (value as { language?: string; value?: string }[]).filter(
                  (e) => (e.value?.trim().length ?? 0) > HERO_LEDE_MAX
                )
              : [];
            return long.length === 0
              ? true
              : `Too long in: ${long.map((e) => e.language).join(', ')}. Keep it under ${HERO_LEDE_MAX} characters.`;
          }),
      }),
      pictures(),
      backgroundColor(),
      textColor(),
    ]),
    newsSection(),
    eventsSection('upcomingEvents', 'Upcoming events', 'eventItem'),
    contentSection('space', 'The space'),
    eventsSection('agenda', 'Agenda', 'agendaItem'),
    contentSection('ethos', 'Ethos'),
    contentSection('about', 'About'),
    joinSection(),
    section('footer', 'Footer', [
      defineField({
        name: 'description',
        title: 'Short description',
        description: 'One or two sentences under the Somi logo.',
        type: 'internationalizedArrayText',
      }),
      defineField({
        name: 'address',
        title: 'Address',
        description:
          'One line per row, e.g. street, postcode and city. Leave empty to use the address in Site Settings.',
        type: 'text',
        rows: 3,
      }),
      defineField({
        name: 'hours',
        title: 'Opening hours',
        description: 'One line per row, e.g. Dimarts a divendres, 17–21 h.',
        type: 'internationalizedArrayText',
      }),
      defineField({
        name: 'contact',
        title: 'Contact',
        description:
          'One per line, as [Label](address). For example: [hola@example.com](mailto:hola@example.com) or [+34 600 000 000](tel:+34600000000).',
        type: 'text',
        rows: 3,
        validation: (r) => r.custom(linksValid),
      }),
      defineField({
        name: 'links',
        title: 'Social and other links',
        description:
          'One link per line, written as [Label](address). For example: [Instagram](https://instagram.com/somi.bcn).',
        type: 'text',
        rows: 5,
        validation: (r) => r.custom(linksValid),
      }),
      backgroundColor(),
      textColor(),
    ]),
  ],
  preview: {
    prepare: () => ({ title: 'Home Page' }),
  },
});
