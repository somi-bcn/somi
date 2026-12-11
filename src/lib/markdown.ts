/** A small, safe markdown subset for Studio text fields, rendered to HTML.
 *
 *   **bold**   *italic* or _italic_   __underline__   [label](address)
 *   A blank line starts a new paragraph; a single line break stays a break.
 *   Lines starting with "- " or "* " make a bullet list.
 *
 *  `__underline__` is not standard markdown (it would be bold) but the owner
 *  asked for underlining and has no other way to write it. Raw HTML is never
 *  passed through: everything is escaped first. Links follow the footer's
 *  rules (`https://`, `mailto:`, `tel:`, `/`, `#`); others stay plain text. */

import { ALLOWED_HREF } from './footerLinks';

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Inline marks inside one block. Input is already escaped. */
function inline(text: string): string {
  return text
    .replace(LINK, (whole, label: string, href: string) => {
      // `&amp;` in an escaped href is fine in an attribute; test the original.
      const raw = href.replace(/&amp;/g, '&');
      if (!ALLOWED_HREF.test(raw)) return whole;
      const external = /^https?:\/\//i.test(raw);
      return `<a href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${label}</a>`;
    })
    .replace(/\*\*(?=\S)([\s\S]+?)\*\*/g, '<strong>$1</strong>')
    .replace(/__(?=\S)([\s\S]+?)__/g, '<u>$1</u>')
    .replace(/(^|[^\w*])\*(?=\S)([^*]+?)\*(?!\w)/g, '$1<em>$2</em>')
    .replace(/(^|[^\w])_(?=\S)([^_]+?)_(?!\w)/g, '$1<em>$2</em>');
}

const BULLET = /^\s*[-*]\s+/;

/** Render the markdown subset to HTML. Empty input gives an empty string. */
export function renderMarkdown(source: string | null | undefined): string {
  if (!source?.trim()) return '';
  return escape(source.replace(/\r\n?/g, '\n'))
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      const lines = block.split('\n');
      if (lines.every((line) => BULLET.test(line))) {
        return `<ul>${lines.map((line) => `<li>${inline(line.replace(BULLET, ''))}</li>`).join('')}</ul>`;
      }
      return `<p>${lines.map(inline).join('<br>')}</p>`;
    })
    .join('');
}
