// One place for every fact the site states. Change it here, not in pages.

export const SITE = {
  name: 'Mylopaws',
  url: 'https://mylopaws.com',
  tagline: 'Bringing solutions for pawfamilies.',
  vision: 'Creating strong & tightly bonded pawfamilies.',
  verticals: 'Travel. Dermacare. Homes. Shopping.',
  description:
    'Bengaluru pet-care platform: pet cabs (Travel), skin and fur therapies (Dermacare), curated cat boarders (Homes) and a licensed pet store (Shopping).',
  /** The one canonical description. Use it word for word on every profile and listing. */
  canonical:
    'Mylopaws is a Bengaluru pet-care platform by Prescom Technologies Private Limited, based in HSR Layout. It solves pet problems end to end through four solutions: Mylopaws Travel (pet cabs, airport and outstation trips), Mylopaws Dermacare (skin and fur therapies and grooming, with a consulting vet), Mylopaws Homes (curated cat boarders who look after cats in their own homes) and Mylopaws Shopping (pet food, supplies and a licensed pet pharmacy at low prices). Every solution is booked on WhatsApp with a real person.',
  email: 'customercare@mylopaws.com',
  locale: 'en_IN',
  themeColor: '#681947',
} as const;

export const CONTACT = {
  travel: { label: 'Mylopaws Travel', phone: '+91 90366 08453', wa: '919036608453', hours: 'Every day, 6 am to midnight' },
  dermacare: { label: 'Mylopaws Dermacare', phone: '+91 91489 35441', wa: '919148935441', hours: 'Monday to Saturday, 11 am to 6 pm' },
  homes: { label: 'Mylopaws Homes & Shopping', phone: '+91 90710 91699', wa: '919071091699', hours: 'Every day' },
  vet: { label: 'Dr Amrita Singh Raghuvanshi', phone: '+91 90710 91699', wa: '919071091699', hours: 'Every day, 9:30 am to 8:30 pm' },
  address: {
    street: '764/A, 22nd Cross, Parangipalya Main Road, 2nd Sector, HSR Layout',
    locality: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560102',
    country: 'IN',
    lat: 12.9073152,
    lng: 77.692928,
  },
} as const;

/** Business facts stated on the site and in schema. */
export const COMPANY = {
  legalName: 'Prescom Technologies Private Limited',
  foundingDate: '2021-10-04',
  founded: '4 October 2021',
} as const;

/** Mylopaws in numbers (totals to date, as Kush reported them). */
export const NUMBERS = {
  asOf: 'December 2026',
  travelTrips: '10,000+',
  dermacareSessions: '589',
  shopOrders: '100+',
  googleRating: '4.9',
  googleReviews: '128',
} as const;

/** Mylopaws Travel fares. Distance is measured from pick-up to drop. */
export const FARES = {
  oneWayPerKm: 50,
  roundTripPerKm: 65,
  waitingPerHour: 100,
} as const;

/** Dermacare first-visit offer at the HSR Layout salon. */
export const DERMACARE_OFFER = { name: 'Full Grooming, first visit', price: 1299 } as const;

/** Retail drug sale licences (Drugs & Cosmetics Act, 1940), Drugs Control Department, Karnataka. */
export const DRUG_LICENCE = {
  holder: 'Prescom Technologies Private Limited',
  issuer: 'Assistant Drugs Controller, Drugs Control Department, Bangalore Circle 6, Karnataka',
  form20: 'KA-B62-271350',
  form21: 'KA-B62-271351',
  validFrom: '4 January 2025',
  retentionDue: '3 January 2030',
} as const;

export const SHOP_WHATSAPP = '919071091699';

export const ANALYTICS = {
  ga4: 'G-F6T11C7GTB',
  ads: 'AW-958815128',
  /** Meta dataset (Pixel) ID: public, it appears in every page's pixel code. */
  metaPixel: '1095195340006967',
} as const;

export const ANANNYA_AGENT_ID = 'agent_9501ka16zka0e8jsct7dqtvvmvkc';

export const SUPABASE = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL ?? 'https://sbajixyhyyjpgkxrhltc.supabase.co',
  // Publishable (anon) key: public by design, protected by row-level security.
  anonKey:
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNiYWppeHloeXlqcGdreHJobHRjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwNzUzNjEsImV4cCI6MjA5ODY1MTM2MX0.rhGIYMQj4CM-1YvVZ26qCtBKz_C9mI-ERhbg6ISXyvg',
} as const;

export const VISION = 'Creating strong & tightly bonded pawfamilies.';

/** The four solutions, in the order the site presents them. */
export const SOLUTIONS = [
  { key: 'travel', href: '/travel/', name: 'Travel', short: 'Pet-friendly cabs, city & outstation' },
  { key: 'dermacare', href: '/dermacare/', name: 'Dermacare', short: 'Skin & fur therapies' },
  { key: 'homes', href: '/homes/', name: 'Homes', short: 'Curated home cat boarders' },
  { key: 'shopping', href: '/shopping/', name: 'Shopping', short: 'Pet supplies, delivered' },
] as const;

export const NAV = [
  { href: '/travel/', label: 'Travel', sol: 'travel' },
  { href: '/dermacare/', label: 'Dermacare', sol: 'dermacare' },
  { href: '/homes/', label: 'Homes', sol: 'homes' },
  { href: '/shopping/', label: 'Shopping', sol: 'shopping' },
  { href: '/pawprints/', label: 'Pawprints' },
  { href: '/about/', label: 'About' },
  { href: '/work-with-us/', label: 'Work with us' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type Intent = 'travel' | 'dermacare' | 'homes' | 'shopping' | 'general';

const WA: Record<Intent, string> = {
  travel: CONTACT.travel.wa,
  dermacare: CONTACT.dermacare.wa,
  homes: CONTACT.homes.wa,
  shopping: CONTACT.homes.wa,
  general: CONTACT.homes.wa,
};
const HELLO: Record<Intent, string> = {
  travel: "Hi Mylopaws, I'd like to book a pet cab.",
  dermacare: "Hi Mylopaws, I'd like to book a Dermacare session for my pet.",
  homes: "Hi Mylopaws, I'd like to book a Homes stay for my cat.",
  shopping: "Hi Mylopaws, I'd like to order for my pet.",
  general: "Hi Mylopaws, I'd like to know more.",
};

/** Every booking CTA opens WhatsApp with the right team, pre-filled. */
export function bookLink(intent: Intent = 'general', text?: string) {
  return waLink(WA[intent], text ?? HELLO[intent]);
}

/** The three WhatsApp lines, for menus and contact blocks. */
export const BOOK_LINES = [
  { intent: 'travel' as const, name: 'Travel', sub: 'Pet cabs', phone: CONTACT.travel.phone },
  { intent: 'dermacare' as const, name: 'Dermacare', sub: 'Skin & fur therapies', phone: CONTACT.dermacare.phone },
  { intent: 'homes' as const, name: 'Homes & Shopping', sub: 'Cat stays & shopping', phone: CONTACT.homes.phone },
];

export const SOCIAL = {
  instagram: { url: 'https://www.instagram.com/mylopaws_/', handle: '@mylopaws_' },
  facebook: { url: 'https://www.facebook.com/mylopaws1', handle: 'mylopaws1' },
  google: { url: 'https://share.google/0NUhGFgr2R0X3RyAM', handle: 'Mylopaws Dermacare Centre' },
  linkedin: { url: 'https://www.linkedin.com/company/mylopaws/', handle: 'Mylopaws' },
} as const;

export function waLink(digits: string, text?: string) {
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
}
