import fs from 'node:fs';
import path from 'node:path';
import { HERO_WIDTHS, heroKey } from '../../scripts/hero-key.mjs';

/** Main photo of an article: small copies from our own domain, or a right-sized Unsplash URL if the build could not fetch it. */
export function heroImage(src: string): { src: string; srcSet?: string } {
  const own = (w: number) => `/images/hero/${heroKey(src)}-${w}.webp`;
  if (HERO_WIDTHS.every((w) => fs.existsSync(path.join(process.cwd(), 'public', own(w))))) return { src: own(960), srcSet: HERO_WIDTHS.map((w) => `${own(w)} ${w}w`).join(', ') };
  if (!src.startsWith('https://images.unsplash.com/')) return { src };
  const un = (w: number) => `${src.split('?')[0]}?w=${w}&h=${Math.round((w * 9) / 16)}&q=70&fm=webp&fit=crop`;
  return { src: un(960), srcSet: HERO_WIDTHS.map((w) => `${un(w)} ${w}w`).join(', ') };
}
