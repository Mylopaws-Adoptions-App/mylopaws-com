import fs from 'node:fs';
import { SUPABASE } from './site';
import { allProducts, sell, type ShopProduct } from './shop';

/** Adoption Kits and the Pawprints of Love e-book (rows in shop_products; contents in kit_contents). */
export type KitPart = { kit_family: string; component_handle: string | null; label: string; qty: number; size: string | null; sort: number; digital: boolean; bonus: boolean };

export const EBOOK_HANDLE = 'pawprints-of-love-ebook';
export const KIT_PAGE = '/shopping/adoption-kit/';
export const EBOOK_PAGE = '/shopping/pawprints-ebook/';
export const VET_CONSULT_VALUE = 650; // the price of a vet consult on the site, counted once in the savings box
export const PUPPY_FAMILY = 'puppy-adoption-kit';
export const ADULT_FAMILY = 'adult-dog-adoption-kit';

/** Goods at MRP (component MRPs from the catalogue and the accessory supplier list), by kit kind and size. */
export const GOODS_MRP: Record<'puppy' | 'adult', Record<'Small' | 'Medium' | 'Large', number>> = {
  puppy: { Small: 1961, Medium: 2141, Large: 2251 },
  adult: { Small: 2374, Medium: 2554, Large: 2814 },
};

export type Breed = { slug: string; name: string; short: string; kind: 'puppy' | 'adult'; size: 'Small' | 'Medium' | 'Large'; handle: string; intro: string; tips: string[] };
export const BREEDS: Breed[] = [
  {
    slug: 'indie-puppy', name: 'Indie Puppy', short: 'Indie', kind: 'puppy', size: 'Medium', handle: 'indie-puppy-adoption-kit',
    intro: 'Indies are hardy, smart and quick to learn. Most adopted Indie puppies need a gentle routine, good food and their vaccines on time. This kit covers the first 30 days.',
    tips: ['Indies grow fast: weigh your puppy every week and adjust the food portions on the pack.', 'Short coats need little grooming. A wipe-down after walks and a bath once your vet says it is okay is enough.', 'Start name and toilet training on day one. The e-book has a day-by-day plan.'],
  },
  {
    slug: 'golden-retriever-puppy', name: 'Golden Retriever Puppy', short: 'Golden Retriever', kind: 'puppy', size: 'Large', handle: 'golden-retriever-puppy-adoption-kit',
    intro: 'Golden Retriever puppies are gentle, food-loving and grow into big dogs. A good start means steady food, chew-safe treats and early grooming habits.',
    tips: ['Goldens love food: use treats for training, and count them in the daily food.', 'Get your puppy used to brushing early. Their coat thickens as they grow.', 'Large breeds should not over-exercise while young. Short walks and play are best.'],
  },
  {
    slug: 'labrador-puppy', name: 'Labrador Puppy', short: 'Labrador', kind: 'puppy', size: 'Large', handle: 'labrador-puppy-adoption-kit',
    intro: 'Labrador puppies are friendly, playful and always hungry. This kit gets you set up with food, treats, grooming and a 30-day plan.',
    tips: ['Labs gain weight easily: measure meals and keep treats small.', 'Chewing is normal at this age. Keep shoes and wires out of reach.', 'Book your free vet consult to plan the vaccine and deworming schedule.'],
  },
  {
    slug: 'german-shepherd-puppy', name: 'German Shepherd Puppy', short: 'German Shepherd', kind: 'puppy', size: 'Large', handle: 'german-shepherd-puppy-adoption-kit',
    intro: 'German Shepherd puppies are clever, loyal and need early training. This kit covers food, treats, grooming, a collar and leash, and a 30-day plan.',
    tips: ['Start short training sessions early. GSDs love having a job.', 'They shed a lot: brushing a few times a week helps.', 'Ask the vet in your free consult about joint-friendly exercise while your puppy grows.'],
  },
  {
    slug: 'beagle-puppy', name: 'Beagle Puppy', short: 'Beagle', kind: 'puppy', size: 'Medium', handle: 'beagle-puppy-adoption-kit',
    intro: 'Beagle puppies are curious, noisy and follow their nose everywhere. This kit gets your home ready for the first 30 days.',
    tips: ['Beagles follow scents: always walk them on a leash.', 'Their ears need a check every week. Ask the vet in your free consult how to clean them.', 'Use treats and patience for training. The e-book shows you how.'],
  },
  {
    slug: 'shih-tzu-puppy', name: 'Shih Tzu Puppy', short: 'Shih Tzu', kind: 'puppy', size: 'Small', handle: 'shih-tzu-puppy-adoption-kit',
    intro: 'Shih Tzu puppies are small, affectionate and have a coat that needs regular care. This kit comes with the small collar and leash.',
    tips: ['Wipe around the eyes daily to prevent tear stains.', 'Start gentle brushing early so grooming stays easy.', 'Small breeds can get cold: keep a warm bed away from the floor fan.'],
  },
  {
    slug: 'indie-adult-dog', name: 'Indie Adult Dog', short: 'Indie adult', kind: 'adult', size: 'Medium', handle: 'indie-adult-dog-adoption-kit',
    intro: 'Adopted an adult Indie? Thank you. Adult rescues settle in best with a calm routine, good food, tick care and lots of patience. This kit has it all, plus a harness for safe walks.',
    tips: ['Give your dog a quiet corner and a few days to settle before meeting lots of people.', 'Check for ticks after every walk, especially in the first weeks.', 'Use the harness for walks until your dog is used to the leash.'],
  },
];
export const breedBySlug = (slug: string) => BREEDS.find((b) => b.slug === slug);
export const breedPath = (b: Breed) => `${KIT_PAGE}${b.slug}/`;

/** Kit contents (public read). Refreshes with the catalogue; never throws. */
export async function kitParts(): Promise<KitPart[]> {
  if (process.env.KIT_FIXTURE) return JSON.parse(fs.readFileSync(process.env.KIT_FIXTURE, 'utf8')) as KitPart[];
  try {
    const url = `${SUPABASE.url}/rest/v1/kit_contents?select=kit_family,component_handle,label,qty,size,sort,digital,bonus&order=sort.asc&limit=1000`;
    const res = await fetch(url, { headers: { apikey: SUPABASE.anonKey, Authorization: `Bearer ${SUPABASE.anonKey}` }, next: { revalidate: 900 } });
    return res.ok ? ((await res.json()) as KitPart[]) : [];
  } catch {
    return [];
  }
}

/** Contents for one kit product (its family, and its size for the generic S/M/L kits). */
export function partsFor(parts: KitPart[], p: Pick<ShopProduct, 'family' | 'variant_label'>): KitPart[] {
  return parts.filter((k) => k.kit_family === p.family && (k.size == null || k.size === p.variant_label));
}

/** Savings box numbers: goods at MRP + the vet consult at its usual price, against the kit price. */
export function savings(kind: 'puppy' | 'adult', size: 'Small' | 'Medium' | 'Large', price: number) {
  const goods = GOODS_MRP[kind][size];
  const worth = goods + VET_CONSULT_VALUE;
  return { goods, consult: VET_CONSULT_VALUE, worth, price, save: Math.max(0, worth - price), pct: Math.max(0, Math.round((1 - price / worth) * 100)) };
}

export async function kitCatalogue() {
  const [all, parts] = await Promise.all([allProducts(), kitParts()]);
  const kits = all.filter((p) => p.category === 'Adoption Kits');
  const ebook = all.find((p) => p.handle === EBOOK_HANDLE) ?? null;
  const fam = (f: string) => kits.filter((p) => p.family === f);
  return { all, parts, kits, ebook, puppy: fam(PUPPY_FAMILY), adult: fam(ADULT_FAMILY), priceOf: (p?: ShopProduct | null) => (p ? sell(p) ?? 0 : 0) };
}
