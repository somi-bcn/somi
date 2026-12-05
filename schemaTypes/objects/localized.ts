/** One entry of an `internationalizedArray` field as the Studio stores it. */
export type LocalizedValue = { _key: string; language?: string; value?: string };

/** The Catalan value of an internationalizedArray, for Studio previews. */
export function catalan(field: unknown): string | undefined {
  if (!Array.isArray(field)) return undefined;
  const entries = field as LocalizedValue[];
  return entries.find((e) => (e.language ?? e._key) === 'ca')?.value ?? entries.find((e) => e.value)?.value;
}

/** Validation: at least one locale has a non-empty value. The site falls back
 *  to Catalan, then to any filled locale, so one translation is enough. */
export function hasSomeLocale(field: unknown): boolean {
  return Array.isArray(field) && (field as LocalizedValue[]).some((e) => e.value?.trim());
}
