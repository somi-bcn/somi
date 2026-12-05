import { stegaClean } from '@sanity/client/stega';

import { parseFooterLinks } from './footerLinks';
import { type Locale, locales, pickLocale } from './sanity/locale';
import type { HomeContent, Picture } from './sanity/queries';

/** Open Graph locale codes for the site's languages. */
const OG_LOCALE: Record<Locale, string> = { ca: 'ca_ES', es: 'es_ES', en: 'en_GB' };

/** Share images are cropped to the size every network expects. */
const SHARE_WIDTH = 1200;
const SHARE_HEIGHT = 630;

/** Canonical path of a locale's home page. Trailing slash, as in the sitemap. */
export const canonicalPath = (locale: Locale) => (locale === 'ca' ? '/' : `/${locale}/`);

/** Clean one line of preview stega and the heading's `*accent*` markers. */
const plain = (value: string | null | undefined) =>
  (stegaClean(value) ?? '')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();

/** Shorten to at most `max` characters at a word boundary, with an ellipsis. */
const clip = (text: string, max: number) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(' '), max * 0.6)).replace(/[\s,;:.–-]+$/, '')}…`;
};

const shareImage = (picture: Omit<Picture, '_key'> | null | undefined, locale: Locale) => {
  const url = stegaClean(picture?.url);
  if (!url) return null;
  return {
    url: `${url}?w=${SHARE_WIDTH}&h=${SHARE_HEIGHT}&fit=crop&auto=format`,
    alt: plain(pickLocale(picture?.alt, locale)),
  };
};

/** Two profile links are the same page if they differ only by www, the
 *  protocol or a trailing slash. */
const sameProfile = (a: string, b: string) => {
  const key = (url: string) =>
    url
      .toLowerCase()
      .replace(/^https?:\/\/(www\.)?/, '')
      .replace(/\/+$/, '');
  return key(a) === key(b);
};

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  ogLocale: string;
  ogLocaleAlternates: string[];
  image: { url: string; alt: string; width: number; height: number } | null;
  /** JSON-LD for the place and its upcoming events, ready for a script tag. */
  jsonLd: string;
}

/** Everything the page head needs for search engines and link previews.
 *  Studio values win; empty ones fall back to the hero, so the page always
 *  has a real title, description and share image. */
export function pageSeo(content: HomeContent | null, locale: Locale, site: URL): PageSeo {
  const settings = content?.settings;
  const t = (field: Parameters<typeof pickLocale>[0]) => plain(pickLocale(field, locale));

  const heading = t(content?.hero?.heading);
  const title = t(settings?.seoTitle) || (heading ? `${heading} | Somi` : 'Somi');
  const description = clip(t(settings?.seoDescription) || t(content?.hero?.lede), 160);
  const canonical = new URL(canonicalPath(locale), site).href;
  const picked = shareImage(settings?.shareImage, locale) ?? shareImage(content?.hero?.pictures?.[0], locale);
  const image = picked && { ...picked, width: SHARE_WIDTH, height: SHARE_HEIGHT };

  // Structured data: Somi as a venue, and its upcoming events.
  const address = plain(settings?.address) || plain(content?.footer?.address);
  const email = plain(settings?.email);
  const sameAs = [
    plain(settings?.instagram),
    ...parseFooterLinks(stegaClean(content?.footer?.links)).flatMap((parts) =>
      parts.flatMap((part) => ('href' in part && /^https?:/i.test(part.href) ? [part.href] : []))
    ),
  ].filter((url, i, all) => url && all.findIndex((other) => sameProfile(other, url)) === i);
  const home = new URL('/', site).href;
  const place = {
    '@type': 'EventVenue',
    '@id': `${home}#somi`,
    name: 'Somi',
    url: home,
    ...(description && { description }),
    ...(address && { address }),
    ...(email && { email }),
    ...(image && { image: image.url }),
    ...(sameAs.length > 0 && { sameAs }),
  };
  const today = new Date().toISOString().slice(0, 10);
  const events = (content?.upcomingEvents?.items ?? []).flatMap((item) => {
    const date = stegaClean(item.date);
    const name = t(item.title);
    if (!date || date < today || !name) return [];
    const about = t(item.description);
    return [
      {
        '@type': 'Event',
        name,
        startDate: date,
        ...(about && { description: about }),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        // Inline, not by @id: Google reads the event's place from here.
        location: { '@type': 'Place', name: 'Somi', ...(address && { address }) },
        organizer: { '@type': 'Organization', name: 'Somi', url: home },
      },
    ];
  });
  const graph = { '@context': 'https://schema.org', '@graph': [place, ...events] };

  return {
    title,
    description,
    canonical,
    ogLocale: OG_LOCALE[locale],
    ogLocaleAlternates: locales.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
    image,
    // `<` escaped so content can never close the script tag.
    jsonLd: JSON.stringify(graph).replace(/</g, '\\u003c'),
  };
}
