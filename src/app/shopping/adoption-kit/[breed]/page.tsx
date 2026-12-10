import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, Faq, JsonLd, PageHero, faqSchema } from '@/components/Blocks';
import { KitBuy } from '@/components/shop/KitBuy';
import { ConsultBlurb, EbookBlurb, KIT_FAQ, KitInside, KitTrust } from '@/components/shop/KitSections';
import { absUrl, imagesOf, imgSrc, sell, shopLink } from '@/lib/shop';
import { BREEDS, KIT_PAGE, breedBySlug, breedPath, kitCatalogue, partsFor } from '@/lib/kits';
import { breadcrumbSchema, meta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const revalidate = 900;
type Params = { breed: string };

export function generateStaticParams(): Params[] {
  return BREEDS.map((b) => ({ breed: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const b = breedBySlug((await params).breed);
  if (!b) return {};
  const price = `₹${({ puppy: { Small: 2299, Medium: 2399, Large: 2499 }, adult: { Small: 2799, Medium: 2899, Large: 2999 } } as const)[b.kind][b.size].toLocaleString('en-IN')}`;
  return meta({
    title: `${b.name} Adoption Kit: First 30 Days | Mylopaws`,
    description: `Just brought home ${/^[AEIOU]/.test(b.name) ? 'an' : 'a'} ${b.name.replace(' Puppy', ' puppy').replace(' Adult Dog', ' adult dog')}? Food, treats, grooming, a ${b.size.toLowerCase()} collar and leash and our 30-day e-book. ${price}, GST and delivery across India included.`,
    path: breedPath(b), image: absUrl(`/shop/p/${b.handle}-2.webp`), imageAlt: `${b.name} Adoption Kit`,
  });
}

export default async function BreedKitPage({ params }: { params: Promise<Params> }) {
  const b = breedBySlug((await params).breed);
  if (!b) notFound();
  const { parts, kits, ebook } = await kitCatalogue();
  const p = kits.find((k) => k.handle === b.handle);
  if (!p) notFound();
  const price = sell(p) ?? 0;
  const img = imagesOf(p)[0] ?? '';
  const inside = partsFor(parts, p);
  const faq = [
    { q: `What is in the ${b.name} Adoption Kit?`, a: `${inside.filter((k) => !k.bonus).map((k) => `${k.qty > 1 ? `${k.qty} × ` : ''}${k.label}`).join('; ')}. Prices include 18% GST and delivery anywhere in India.` },
    { q: `Why the ${b.size.toLowerCase()} size for a ${b.short}?`, a: `${b.size} collars, leashes${b.kind === 'adult' ? ' and harnesses' : ''} fit most ${b.short}s at this age. If your dog is much smaller or bigger than usual, pick a different size on the main Adoption Kit page or message us on WhatsApp.` },
    ...KIT_FAQ.slice(3),
  ];
  const url = `${SITE.url}${breedPath(b)}`;
  const others = BREEDS.filter((x) => x.slug !== b.slug);

  return (
    <>
      <PageHero sol="shopping" crumbs={[{ href: '/shopping/', label: 'Shopping' }, { href: KIT_PAGE, label: 'Adoption Kits' }, { label: b.name }]}
        eyebrow={b.kind === 'puppy' ? 'Puppy adoption kit' : 'Adult dog adoption kit'}
        title={<>{b.name} <em>Adoption Kit</em></>}
        lead={b.intro} />
      <section className="section tight"><div className="wrap"><KitTrust /></div></section>
      <section className="section alt kit-sec">
        <div className="wrap kit-row">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imgSrc(img)} alt={`${b.name} Adoption Kit by Mylopaws`} width={600} height={600} className="kit-img" />
          </div>
          <div>
            <p className="eyebrow">{b.size} collar and leash{b.kind === 'adult' ? ' and harness' : ''} · GST and delivery across India included</p>
            <h2>Everything for the first 30 days</h2>
            <KitBuy options={[{ handle: p.handle, label: b.size, title: p.title, price, img }]} category="Adoption Kits" list={`${b.name} kit page`} />
            <KitInside parts={inside} />
          </div>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap narrow">
          <h2>Tips for your first weeks with {/^[AEIOU]/.test(b.short) ? 'an' : 'a'} {b.short}</h2>
          <ul className="ticks">{b.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="muted small">General tips, not medical advice. For vaccines, deworming or anything that worries you, please see your vet.</p>
        </div>
      </section>
      <section className="section alt"><div className="wrap"><EbookBlurb cover={imagesOf(ebook ?? { images: null, image_url: '/shop/p/pawprints-of-love-ebook-1.webp' })[0]} standalone={ebook ? sell(ebook) : null} /></div></section>
      <section className="section tight"><div className="wrap"><ConsultBlurb /></div></section>
      <section className="section">
        <div className="wrap narrow">
          <h2>Questions</h2>
          <Faq items={faq} />
          <p className="muted small">The kit has no prescription medicines and no dewormers. Your vet should decide those.</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap">
          <h2>Kits for other breeds</h2>
          <p className="chiprow wrapchips">
            {others.map((x) => <Link key={x.slug} className="chip" href={breedPath(x)} aria-pressed={false}>{x.name}</Link>)}
            <Link className="chip" href={`${KIT_PAGE}#puppy`} aria-pressed={false}>Any breed: pick a size</Link>
          </p>
        </div>
      </section>
      <CtaBand title={<>Questions about your <em>{b.short}</em>?</>} text="Message the Mylopaws team on WhatsApp. We usually reply within the hour." href={shopLink(`Hi Mylopaws, I have a question about the ${b.name} Adoption Kit.`)} label="Chat on WhatsApp" />
      <JsonLd data={[
        {
          '@context': 'https://schema.org', '@type': 'Product', name: p.title, url, sku: p.handle, image: imagesOf(p).map(absUrl), description: p.description ?? p.short_desc ?? '', brand: { '@type': 'Brand', name: 'Mylopaws' }, category: 'Adoption Kits',
          offers: { '@type': 'Offer', url, priceCurrency: 'INR', price: price.toFixed(2), availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
            shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'INR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' } },
            seller: { '@type': 'Organization', name: SITE.name, url: SITE.url } },
        },
        faqSchema(faq),
        breadcrumbSchema([{ name: 'Shopping', path: '/shopping/' }, { name: 'Adoption Kits', path: KIT_PAGE }, { name: b.name, path: breedPath(b) }]),
      ]} />
    </>
  );
}
