/** A run of body text: plain, or a term with a definition shown on hover. */
export type TextPart = { text: string; definition?: string };

/** `**word**(definition)`, the Studio syntax for a term with a definition. */
const TERM = /\*\*([^*]+?)\*\*\s?\(([^)]+)\)/g;

/** Split body text into plain runs and defined terms. */
export function splitTerms(text: string): TextPart[] {
  const parts: TextPart[] = [];
  let last = 0;
  for (const match of text.matchAll(TERM)) {
    if (match.index > last) parts.push({ text: text.slice(last, match.index) });
    parts.push({ text: match[1].trim(), definition: match[2].trim() });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}

/** Number of words a reader sees: the term syntax and definitions don't count. */
export function visibleWords(text: string): number {
  return text.replace(TERM, '$1').trim().split(/\s+/).length;
}
