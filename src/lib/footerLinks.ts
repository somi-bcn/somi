/** The footer is one Studio text field of markdown links, `[Label](address)`,
 *  one per line. Only that link syntax is understood; anything else on a line
 *  is shown as plain text. Shared by the Studio validation and the page. */

export type FooterPart = { text: string } | { label: string; href: string };

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
/** Addresses a link may point at: web, email, phone, or this site. */
export const ALLOWED_HREF = /^(https?:\/\/|mailto:|tel:|\/|#)/i;

/** Split the field into lines, each a list of text and link parts. Lines
 *  without content are dropped. */
export function parseFooterLinks(value: string | null | undefined): FooterPart[][] {
  if (!value) return [];
  return value
    .split('\n')
    .map((line) => {
      const parts: FooterPart[] = [];
      let last = 0;
      for (const match of line.matchAll(LINK)) {
        const [whole, label = '', href = ''] = match;
        if (match.index > last) parts.push({ text: line.slice(last, match.index) });
        parts.push(ALLOWED_HREF.test(href) ? { label, href } : { text: whole });
        last = match.index + whole.length;
      }
      if (last < line.length) parts.push({ text: line.slice(last) });
      return parts;
    })
    .filter((parts) => parts.some((p) => ('href' in p ? true : p.text.trim())));
}

/** Addresses inside `[Label](address)` that the page would refuse to link. */
export function invalidFooterLinks(value: string | null | undefined): string[] {
  if (!value) return [];
  return [...value.matchAll(LINK)].map((m) => m[2] ?? '').filter((href) => !ALLOWED_HREF.test(href));
}
