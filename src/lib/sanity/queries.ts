import groq from 'groq';

/** One entry of an `internationalizedArray` field: the locale is on `language`,
 *  `_key` is a random id. */
export type IntlArray = { _key: string; language: string; value?: string | null }[] | null;

const pictures = groq`pictures[]{
  _key,
  alt,
  "url": asset->url,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height
}`;

const items = groq`items[]{ _key, title, date, description, price }`;

const content = groq`heading, subtitle, body, ${pictures}, layout, backgroundColor, textColor`;

export const homeContentQuery = groq`*[_type == "homePage"][0]{
  hero{ heading, subtitle, lede, ${pictures}, backgroundColor, textColor },
  news{ active, body, ctaLabel, ctaTarget, backgroundColor, textColor },
  upcomingEvents{ heading, subtitle, ${items}, backgroundColor, textColor },
  space{ ${content} },
  agenda{ heading, subtitle, items[]{ _key, title, description, day }, backgroundColor, textColor },
  ethos{ ${content} },
  about{ ${content} },
  // Join has a second text block where the others have pictures.
  join{ heading, subtitle, body, layout, backgroundColor, textColor, aside{ heading, body, textColor }, cta },
  footer{ description, address, hours, contact, links, backgroundColor, textColor },
  "settings": *[_id == "siteSettings"][0]{
    seoTitle,
    seoDescription,
    shareImage{ alt, "url": asset->url, "width": asset->metadata.dimensions.width, "height": asset->metadata.dimensions.height },
    address,
    email,
    instagram
  }
}`;

export interface Picture {
  _key: string;
  alt: IntlArray;
  url: string | null;
  width: number | null;
  height: number | null;
}

export interface EventItem {
  _key: string;
  title: IntlArray;
  /** `YYYY-MM-DD` */
  date: string | null;
  description: IntlArray;
  price: IntlArray;
}

export interface ContentSection {
  heading: IntlArray;
  subtitle: IntlArray;
  body: IntlArray;
  pictures?: Picture[] | null;
  layout: 'normal' | 'reversed' | null;
  backgroundColor: string | null;
  textColor: string | null;
  cta?: IntlArray;
  /** Join only: a titled markdown block in place of the pictures. */
  aside?: { heading: IntlArray; body: IntlArray; textColor: string | null } | null;
}

export interface NewsBanner {
  active: boolean | null;
  body: IntlArray;
  ctaLabel: IntlArray;
  /** A section anchor id, e.g. `join`. */
  ctaTarget: string | null;
  backgroundColor: string | null;
  textColor: string | null;
}

export interface AgendaItem {
  _key: string;
  title: IntlArray;
  description: IntlArray;
  /** `monday` … `sunday` */
  day: string | null;
}

export interface AgendaSection {
  heading: IntlArray;
  subtitle: IntlArray;
  items: AgendaItem[] | null;
  backgroundColor: string | null;
  textColor: string | null;
}

export interface EventsSection {
  heading: IntlArray;
  subtitle: IntlArray;
  items: EventItem[] | null;
  backgroundColor: string | null;
  textColor: string | null;
}

/** The Site Settings singleton: search and sharing metadata, place and contact. */
export interface SiteSettings {
  seoTitle: IntlArray;
  seoDescription: IntlArray;
  shareImage: Omit<Picture, '_key'> | null;
  address: string | null;
  email: string | null;
  instagram: string | null;
}

export interface HomeContent {
  hero: {
    heading: IntlArray;
    subtitle: IntlArray;
    lede: IntlArray;
    pictures: Picture[] | null;
    backgroundColor: string | null;
    textColor: string | null;
  } | null;
  news: NewsBanner | null;
  upcomingEvents: EventsSection | null;
  space: ContentSection | null;
  agenda: AgendaSection | null;
  ethos: ContentSection | null;
  about: ContentSection | null;
  join: ContentSection | null;
  footer: {
    description: IntlArray;
    address: string | null;
    hours: IntlArray;
    /** Markdown links, one per line; see `src/lib/footerLinks.ts`. */
    contact: string | null;
    /** Markdown links, one per line; see `src/lib/footerLinks.ts`. */
    links: string | null;
    backgroundColor: string | null;
    textColor: string | null;
  } | null;
  settings: SiteSettings | null;
}
