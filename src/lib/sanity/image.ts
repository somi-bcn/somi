import { stegaClean } from '@sanity/client/stega';

const WIDTHS = [480, 800, 1200, 1600];

export function imageSources(url: string | null, originalWidth: number | null) {
  const clean = stegaClean(url);
  if (!clean) return null;
  const widths = WIDTHS.filter((w) => !originalWidth || w <= originalWidth);
  if (widths.length === 0 && originalWidth) widths.push(originalWidth);
  const at = (w: number) => `${clean}?w=${w}&fit=max&auto=format`;
  return {
    src: at(widths.at(-1) ?? 1200),
    srcset: widths.map((w) => `${at(w)} ${w}w`).join(', '),
  };
}
