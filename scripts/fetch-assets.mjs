// Pulls brand photos and the logo from the public Supabase "Image Assets" bucket at build time,
// resizes them to web-friendly WebP and writes them to public/images/. Failure is never fatal:
// pages fall back to branded panels when an image is missing.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { HERO_WIDTHS, heroKey } from './hero-key.mjs';

const BASE = (process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sbajixyhyyjpgkxrhltc.supabase.co') + '/storage/v1/object/public/Image%20Assets/';
const OUT = path.join(process.cwd(), 'public', 'images');

const PHOTOS = {
  'vet-dog': 'A vet with a dog.jpeg',
  'vet-cat': 'A vet inspecting a cat.jpeg',
  'travel-hiker': 'Hiker with two dogs in natural surroundings.jpeg',
  'travel-air': 'Air Travel.jpeg',
  'cat-dog-sleeping': 'A dog and a cat sleeping close to each other.jpeg',
  'pawfamily': 'Pawfamily_Cute.jpeg',
};
const LOGO = { 'mylopaws-logo': 'Mylopaws Transparent Logo.png' };

fs.mkdirSync(OUT, { recursive: true });

async function get(name) {
  const res = await fetch(BASE + encodeURIComponent(name), { signal: AbortSignal.timeout(60000) });
  if (!res.ok) throw new Error(`${res.status} ${name}`);
  return Buffer.from(await res.arrayBuffer());
}

let ok = 0, fail = 0;
for (const [slug, file] of Object.entries(PHOTOS)) {
  const dest = path.join(OUT, `${slug}.webp`);
  if (fs.existsSync(dest)) { ok++; continue; }
  try {
    const buf = await get(file);
    await sharp(buf).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
    ok++;
  } catch (e) { fail++; console.warn('[assets] skipped', slug, '-', e.message); }
}
for (const [slug, file] of Object.entries(LOGO)) {
  const dest = path.join(OUT, `${slug}.png`);
  if (fs.existsSync(dest)) { ok++; continue; }
  try { fs.writeFileSync(dest, await get(file)); ok++; } catch (e) { fail++; console.warn('[assets] skipped', slug, '-', e.message); }
}
// Blog hero photos: self-hosted so they never depend on a hotlink. Each entry lists candidate
// URLs tried in order (the Unsplash download endpoint follows redirects to the real file).
const BLOG = {
  'stray-dog-laws-india': [
    'https://images.unsplash.com/photo-1575728762570-ddad36532592?fm=jpg&q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.1.0',
    'https://unsplash.com/photos/Mr7_jB38Ao4/download?force=true&w=1600',
  ],
  'flying-with-pets-bangalore': [
    'https://unsplash.com/photos/5DzV0RnpUlA/download?force=true&w=1600',
    'https://images.unsplash.com/photo-1696875135742-c3044510c9e2?fm=jpg&q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.1.0',
  ],
};
const BLOG_OUT = path.join(OUT, 'blog');
fs.mkdirSync(BLOG_OUT, { recursive: true });
for (const [slug, urls] of Object.entries(BLOG)) {
  const dest = path.join(BLOG_OUT, `${slug}.webp`);
  if (fs.existsSync(dest)) { ok++; continue; }
  let done = false;
  for (const u of urls) {
    try {
      const res = await fetch(u, { redirect: 'follow', signal: AbortSignal.timeout(60000), headers: { 'User-Agent': 'Mozilla/5.0 mylopaws-build' } });
      if (!res.ok) throw new Error(`${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      await sharp(buf).rotate().resize({ width: 1600, height: 900, fit: 'cover', withoutEnlargement: true }).webp({ quality: 78 }).toFile(dest);
      done = true; ok++; break;
    } catch (e) { console.warn('[assets] blog', slug, 'failed', u, '-', e.message); }
  }
  if (!done) fail++;
}
// Article hero photos: 16:9 WebP copies in phone-to-desktop widths, served from our own domain. Handles both Unsplash
// photos and our own files; the page falls back to the original if a copy is missing (see src/lib/hero.ts).
const HERO_OUT = path.join(OUT, 'hero');
fs.mkdirSync(HERO_OUT, { recursive: true });
const POSTS = path.join(process.cwd(), 'content', 'posts');
const heroes = new Set(fs.readdirSync(POSTS).filter((f) => f.endsWith('.md')).map((f) => /^image:\s*["']?([^"'\n]+)/m.exec(fs.readFileSync(path.join(POSTS, f), 'utf8'))?.[1]?.trim()).filter(Boolean));
for (const src of heroes) {
  const key = heroKey(src);
  const dest = (w) => path.join(HERO_OUT, `${key}-${w}.webp`);
  if (HERO_WIDTHS.every((w) => fs.existsSync(dest(w)))) { ok++; continue; }
  try {
    let buf;
    if (src.startsWith('http')) {
      const res = await fetch(src, { signal: AbortSignal.timeout(60000), headers: { 'User-Agent': 'Mozilla/5.0 mylopaws-build' } });
      if (!res.ok) throw new Error(`${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
    } else buf = fs.readFileSync(path.join(process.cwd(), 'public', src));
    const sizes = [];
    for (const w of HERO_WIDTHS) {
      let out;
      for (const quality of [70, 58, 46, 36]) { // busy photos (fur, grass) step down until they fit about 0.1 KB per pixel of width
        out = await sharp(buf).rotate().resize({ width: w, height: Math.round((w * 9) / 16), fit: 'cover' }).webp({ quality }).toBuffer();
        if (out.length <= w * 102) break;
      }
      fs.writeFileSync(dest(w), out); sizes.push(`${w}w ${Math.round(out.length / 1024)}KB`);
    }
    ok++; console.log(`[assets] hero ${key}: ${Math.round(buf.length / 1024)}KB -> ${sizes.join(', ')}`);
  } catch (e) { fail++; console.warn('[assets] hero', key, 'skipped -', e.message); }
}
console.log(`[assets] ${ok} ready, ${fail} skipped`);
