import Link from 'next/link';
import { permanentRedirect } from 'next/navigation';
import { CtaBand, Faq, JsonLd, PageHero, faqSchema } from '@/components/Blocks';
import { KitBuy } from '@/components/shop/KitBuy';
import { absUrl, imagesOf, imgSrc, inr, sell, shopLink } from '@/lib/shop';
import { EBOOK_PAGE, KIT_PAGE, kitCatalogue } from '@/lib/kits';
import { breadcrumbSchema, meta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const revalidate = 900;

export const metadata = meta({
  title: 'Pawprints of Love: 30-Day Guide for New Pet Parents (E-book)',
  description: 'A 109-page, day-by-day guide for your first 30 days with a new puppy or dog: training, food, grooming, vaccines and vet visits. Instant PDF download, ₹249.',
  path: EBOOK_PAGE, image: absUrl('/shop/p/pawprints-of-love-ebook-1.webp'), imageAlt: 'Pawprints of Love e-book cover',
  keywords: ['new puppy guide', 'first time dog owner guide India', 'puppy training ebook', 'pawprints of love'],
});

const FAQ = [
  { q: 'What is Pawprints of Love?', a: 'Pawprints of Love is a 109-page guide by Mylopaws for new pet parents. It takes you through your first 30 days with a new puppy or dog, one step at a time, from getting your home ready to training, food, grooming, vaccines and vet visits.' },
  { q: 'How do I get the e-book after paying?', a: 'A download button appears on your order page right after payment, and we send the link on WhatsApp too (and by email if you give one). The link works for 7 days, and you can get a fresh link from your order page any time.' },
  { q: 'Can I read it on my phone?', a: 'Yes. It is a PDF, so it opens on any phone, tablet or computer.' },
  { q: 'Is the e-book included in the Adoption Kits?', a: 'Yes. Every Mylopaws Adoption Kit includes the e-book for free, along with a free vet video consult.' },
  { q: 'Can I share my copy?', a: 'Please don’t. Each copy carries the buyer’s name and order number and is for personal use. If a friend needs one, they can buy it here.' },
  { q: 'Is it for puppies or adult dogs?', a: 'Both. It follows a puppy’s life stages, and the routines, training and health chapters work for newly adopted adult dogs too.' },
];

export default async function EbookPage() {
  const { ebook, puppy } = await kitCatalogue();
  if (!ebook) permanentRedirect(KIT_PAGE);
  const price = sell(ebook) ?? 249;
  const img = imagesOf(ebook)[0] ?? '/shop/p/pawprints-of-love-ebook-1.webp';
  const kitPrice = puppy[0] ? sell(puppy[0]) : null;
  const url = `${SITE.url}${EBOOK_PAGE}`;
  return (
    <>
      <PageHero sol="shopping" crumbs={[{ href: '/shopping/', label: 'Shopping' }, { href: KIT_PAGE, label: 'Adoption Kits' }, { label: 'Pawprints of Love e-book' }]}
        eyebrow="E-book · instant download"
        title={<>Pawprints of Love: <em>your first 30 days</em> with a new dog</>}
        lead="A 109-page, day-by-day guide for first-time pet parents, written by the Mylopaws team." />
      <section className="section tight">
        <div className="wrap kit-row">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={imgSrc(img)} alt="Pawprints of Love e-book cover" width={560} height={560} className="kit-img" />
          <div>
            <h2>What you&rsquo;ll learn</h2>
            <ul className="ticks">
              <li><b>Before day one:</b> preparing your family, puppy-proofing your home and the shopping list</li>
              <li><b>Level 1, basic training:</b> name, toilet, crate, leash and doorway manners</li>
              <li><b>Levels 2 and 3, your pawfam:</b> routines, play, socialising and building trust</li>
              <li><b>Level 4, health basics:</b> food, grooming, vaccines, deworming and when to see a vet</li>
              <li><b>Life stages:</b> what to expect from newborn to senior</li>
              <li><b>FAQs:</b> the questions new pet parents ask most</li>
            </ul>
            <KitBuy options={[{ handle: ebook.handle, label: 'PDF', title: ebook.title, price, img }]} category="Books & Guides" cta="Buy the e-book" list="E-book page" />
            <p className="muted small">PDF, 109 pages, in English. You get the download link on screen right after payment and on WhatsApp. Your copy carries your name and is for personal use.</p>
            {kitPrice ? <p className="ok-line">Getting a new dog? It&rsquo;s <b>free</b> in every <Link href={KIT_PAGE}>Adoption Kit</Link> (from {inr(kitPrice)}, with a free vet consult and free delivery).</p> : null}
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap narrow">
          <h2>Questions</h2>
          <Faq items={FAQ} />
        </div>
      </section>
      <CtaBand title={<>Questions about your <em>new dog</em>?</>} text="Message the Mylopaws team on WhatsApp. We usually reply within the hour." href={shopLink('Hi Mylopaws, I have a question about the Pawprints of Love e-book.')} label="Chat on WhatsApp" />
      <JsonLd data={[
        {
          '@context': 'https://schema.org', '@type': ['Product', 'Book'], name: 'Pawprints of Love', alternateName: ebook.title, url, image: [absUrl(img)],
          description: ebook.description ?? '', isbn: '978-93-5776-194-9', numberOfPages: 109, bookFormat: 'https://schema.org/EBook', inLanguage: 'en',
          author: { '@type': 'Person', name: 'Priya Chandrasekar Iyer' }, publisher: { '@type': 'Organization', name: 'Mylopaws', url: SITE.url }, brand: { '@type': 'Brand', name: 'Mylopaws' },
          offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: price.toFixed(2), availability: 'https://schema.org/InStock', seller: { '@type': 'Organization', name: SITE.name, url: SITE.url } },
        },
        faqSchema(FAQ),
        breadcrumbSchema([{ name: 'Shopping', path: '/shopping/' }, { name: 'Adoption Kits', path: KIT_PAGE }, { name: 'Pawprints of Love e-book', path: EBOOK_PAGE }]),
      ]} />
    </>
  );
}
