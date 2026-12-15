const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Turn a colour code typed in the Studio (`#b1302d`, `b1302d`, `#fff`, with
 *  optional alpha) into a CSS hex colour, or `null` if it is not one. Shared by
 *  the Studio validation and the page, so whatever validates also renders. */
export function normalizeHexColor(value: string | null | undefined): string | null {
  const trimmed = value?.trim();
  if (!trimmed || !HEX.test(trimmed)) return null;
  return `#${trimmed.replace(/^#/, '').toLowerCase()}`;
}

/** CSS colour for a section's text choice, from the design tokens. `null`
 *  keeps the section's default (ink on most sections, chalk on the hero). */
export function textColorValue(value: string | null | undefined): string | null {
  return BRAND_TEXT_COLORS[value ?? ''] ?? null;
}

/** Brand colours the Studio offers for a heading or a text block, beyond
 *  black and white. Values match `BRAND_COLOR_OPTIONS`. */
const BRAND_TEXT_COLORS: Record<string, string> = {
  black: 'var(--color-ink)',
  white: 'var(--color-chalk)',
  red: 'var(--color-red)',
  // Olive was dropped from the palette (Dec 2026); blocks saved with it show teal.
  olive: 'var(--color-teal)',
  yellow: 'var(--color-yellow)',
  teal: 'var(--color-teal)',
};

/** Studio choices for a brand text colour; "default" keeps the section's. */
export const BRAND_COLOR_OPTIONS = [
  { title: 'Default', value: 'default' },
  { title: 'Black', value: 'black' },
  { title: 'White', value: 'white' },
  { title: 'Red', value: 'red' },
  { title: 'Yellow', value: 'yellow' },
  { title: 'Teal', value: 'teal' },
];

/** Inline `style` for a section's background and text colour, or undefined. */
export function sectionStyle(background: string | null, text: string | null): string | undefined {
  const rules = [background && `background-color: ${background}`, text && `color: ${text}`].filter(Boolean);
  return rules.length > 0 ? rules.join('; ') : undefined;
}
