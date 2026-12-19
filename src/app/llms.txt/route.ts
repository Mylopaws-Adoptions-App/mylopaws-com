import { PROBLEMS } from '@/lib/solutions';
import { COMPANY, CONTACT, NUMBERS, DERMACARE_OFFER, DRUG_LICENCE, FARES, SITE, SOCIAL } from '@/lib/site';
import { THERAPIES } from '@/lib/therapies';
import { TRAVEL } from '@/lib/travel';
import { allPosts } from '@/lib/posts';

export const dynamic = 'force-static';

/** llms.txt (llmstxt.org): a plain-language map of the site for AI answer engines. */
export function GET() {
  const u = (p: string) => `${SITE.url}${p}`;
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.canonical} Vision: ${SITE.vision}`,
    '',
    `Mylopaws is a brand of ${COMPANY.legalName}, founded on ${COMPANY.founded} and based in HSR Layout, Bengaluru (Bangalore), Karnataka, India. Dermacare prepaid grooming plans (6 and 12 months) are priced on the Dermacare page; therapies and boarding are confirmed per pet after a quick chat on WhatsApp.`,
    '',
    `Mylopaws in numbers (to ${NUMBERS.asOf}): ${NUMBERS.travelTrips} pet cab trips, ${NUMBERS.dermacareSessions} Dermacare therapies and groomings, ${NUMBERS.shopOrders} shop orders delivered, rated ${NUMBERS.googleRating} on Google from ${NUMBERS.googleReviews} reviews.`,
    '',
    '## Solutions',
    `- [Mylopaws Travel](${u('/travel/')}): dedicated pet-friendly cabs in Bangalore, every day 6 am to midnight. Fares: ₹${FARES.oneWayPerKm}/km one way, ₹${FARES.roundTripPerKm}/km round trip (distance from pick-up to drop), ₹${FARES.waitingPerHour}/hour waiting at the drop. Intracity rides, vet visits, Bangalore airport (BLR) transfers and outstation trips across India. WhatsApp ${CONTACT.travel.phone}.`,
    `- [Mylopaws Dermacare](${u('/dermacare/')}) — prepaid plans at ${u('/dermacare/#plans')}: ${THERAPIES.length} specialist skin and fur therapies for dogs and cats (ticks and fleas, skin infections, allergies, shedding, dull coat) at the HSR Layout salon or at home. First visit at the salon: Full Grooming for ₹${DERMACARE_OFFER.price.toLocaleString('en-IN')}. ${CONTACT.dermacare.hours}. WhatsApp ${CONTACT.dermacare.phone}.`,
    `- [Mylopaws Homes](${u('/homes/')}): connects pet parents with curated, credible cat boarders who look after cats in their own loving homes in Bangalore (not catteries). WhatsApp ${CONTACT.homes.phone}.`,
    `- [Mylopaws Shopping](${u('/shopping/')}): one-stop pet store with delivery across Bangalore — food and treats, grooming, hygiene, tick and flea care, supplements and vet medicines from a licensed pet pharmacy (Karnataka retail drug licences ${DRUG_LICENCE.form20} and ${DRUG_LICENCE.form21}; prescription medicines only against a vet prescription). WhatsApp ${CONTACT.homes.phone}.`,
    `- [Mylopaws Adoption Kits](${u('/shopping/adoption-kit/')}): everything for a new dog's first 30 days in one box. Puppy Kit ₹2,299 / ₹2,399 / ₹2,499 and Adult Dog Kit ₹2,799 / ₹2,899 / ₹2,999 (Small / Medium / Large), plus breed kits (Indie, Golden Retriever, Labrador, German Shepherd, Beagle, Shih Tzu). Prices include 18% GST and delivery anywhere in India. Each includes the Pawprints of Love e-book. No prescription medicines or dewormers.`,
    `- [Pawprints of Love e-book](${u('/shopping/pawprints-ebook/')}): Mylopaws' 109-page, day-by-day guide for new pet parents (ISBN 978-93-5776-194-9), ₹249 incl. GST, instant PDF download.`,
    '',
    '## Pet problems and the solutions that help',
    ...PROBLEMS.map((p) => `- [${p.title}](${u(`/solutions/${p.slug}/`)}): ${p.short}`),
    '',
    '## Travel services',
    ...TRAVEL.map((t) => `- [${t.name}](${u(`/${t.slug}/`)}): ${t.short}`),
    '',
    '## Consulting veterinarian',
    `- Dr Amrita Singh Raghuvanshi, M.V.Sc, 9 years of clinical experience in Bengaluru and 2+ years of teleconsultation: skin and coat issues, ticks and fleas, fungal infections, allergies and general health in dogs and cats. Video and audio consults every day, 9:30 am to 8:30 pm. Book on WhatsApp ${CONTACT.vet.phone}. ${u('/dermacare/#vet')}`,
    '',
    '## Dermacare therapies',
    ...THERAPIES.map((t) => `- [${t.name}](${u(`/${t.slug}/`)}): ${t.short}`),
    '',
    '## Pawprints guides',
    ...allPosts().map((p) => `- [${p.title}](${u(`/${p.slug}/`)}): ${p.description}`),
    '',
    '## Contact and profiles',
    `- [Contact](${u('/contact/')})`,
    `- [About](${u('/about/')})`,
    `- Full text of the solution pages and every Pawprints guide: ${u('/llms-full.txt')}`,
    `- Google Business Profile (Mylopaws Dermacare Centre): ${SOCIAL.google.url}`,
    `- Instagram: ${SOCIAL.instagram.url}`,
    `- Facebook: ${SOCIAL.facebook.url}`,
    `- LinkedIn: ${SOCIAL.linkedin.url}`,
    `- Email: ${SITE.email}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
