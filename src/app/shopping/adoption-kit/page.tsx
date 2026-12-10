import Link from 'next/link';
import { CtaBand, Faq, JsonLd, PageHero, faqSchema } from '@/components/Blocks';
import { KitBuy, type KitOption } from '@/components/shop/KitBuy';
import { ConsultBlurb, EbookBlurb, KIT_FAQ, KitInside, KitTrust, SIZE_HINT } from '@/components/shop/KitSections';
import { absUrl, imagesOf, imgSrc, sell, shopLink, sizeRank, type ShopProduct } from '@/lib/shop';
import { BREEDS, KIT_PAGE, breedPath, kitCatalogue } from '@/lib/kits';
import { breadcrumbSchema, meta } from '@/lib/seo';
import { SITE } from '@/lib/site';

export const revalidate = 900;

export const metadata = meta({
  title: 'Dog Adoption Kit for Puppies and Adult Dogs | Mylopaws',
  description: 'Everything for your new dog’s first 30 days: food, treats, grooming, collar and leash and our Pawprints of Love e-book. From ₹2,299, GST and delivery across India included.',
  path: KIT_PAGE,
  image: absUrl('/shop/p/puppy-adoption-kit-2.webp'),
  imageAlt: 'Mylopaws Puppy Adoption Kit',
  keywords: ['dog adoption kit', 'puppy starter kit', 'new puppy kit India', 'adopted dog essentials', 'puppy kit gift'],
});

const opts = (fam: ShopProduct[]): KitOption[] =>
  [...fam].sort((a, b) => sizeRank(a.variant_label) - sizeRank(b.variant_label)).map((p) => ({
    handle: p.handle, label: p.variant_label ?? 'Standard', title: p.title, price: sell(p) ?? 0, img: imagesOf(p)[0] ?? '', hint: SIZE_HINT[p.variant_label ?? ''],
  }));

function productSchema(name: string, url: string, img: string, desc: string, price: number, high: number) {
  return {
    '@context': 'https://schema.org', '@type': 'Product', name, url, image: [absUrl(img)], description: desc, brand: { '@type': 'Brand', name: 'Mylopaws' }, category: 'Adoption Kits',
    offers: { '@type': 'AggregateOffer', url, priceCurrency: 'INR', lowPrice: price.toFixed(2), highPrice: high.toFixed(2), offerCount: 3, availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition',
      shippingDetails: { '@type': 'OfferShippingDetails', shippingRate: { '@type': 'MonetaryAmount', value: '0', currency: 'INR' }, shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'IN' } },
      seller: { '@type': 'Organization', name: SITE.name, url: SITE.url } },
  };
}

export default async function AdoptionKitPage() {
  const { parts, puppy, adult, ebook, kits } = await kitCatalogue();
  const pOpts = opts(puppy), aOpts = opts(adult);
  const pPrice = pOpts[0]?.price ?? 2299, aPrice = aOpts[0]?.price ?? 2799;
  const pHigh = pOpts[pOpts.length - 1]?.price ?? pPrice, aHigh = aOpts[aOpts.length - 1]?.price ?? aPrice;
  const pParts = parts.filter((k) => k.kit_family === puppy[0]?.family);
  const aParts = parts.filter((k) => k.kit_family === adult[0]?.family);
  const breedCards = BREEDS.map((b) => ({ b, p: kits.find((k) => k.handle === b.handle) })).filter((x) => x.p);
  const url = `${SITE.url}${KIT_PAGE}`;

  return (
    <>
      <PageHero sol="shopping" crumbs={[{ href: '/shopping/', label: 'Shopping' }, { label: 'Adoption Kits' }]}
        eyebrow="New dog? Start here"
        title={<>Adoption Kits for your new dog&rsquo;s <em>first 30 days</em></>}
        lead="Food, treats, grooming, a collar and leash in your size, and our Pawprints of Love e-book. One box, with GST and delivery anywhere in India included in the price.">
        <div className="btn-row">
          <a className="btn btn-primary" href="#puppy">Puppy Kit · from ₹{pPrice.toLocaleString('en-IN')}</a>
          <a className="btn btn-ghost" href="#adult">Adult Dog Kit · from ₹{aPrice.toLocaleString('en-IN')}</a>
        </div>
      </PageHero>

      <section className="section tight"><div className="wrap"><KitTrust /></div></section>

      {breedCards.length > 0 && (
        <section className="section tight">
          <div className="wrap">
            <h2>Shop by breed</h2>
            <p className="muted">Each breed kit comes pre-set to the right collar and leash size.</p>
            <div className="breed-grid">
              {breedCards.map(({ b, p }) => (
                <Link key={b.slug} href={breedPath(b)} className="breed-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={imgSrc(imagesOf(p!)[0])} alt={`${b.name} Adoption Kit`} width={300} height={300} loading="lazy" />
                  <b>{b.name}</b><small>{b.size} size · ₹{(sell(p!) ?? 0).toLocaleString('en-IN')}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {pOpts.length > 0 && (
        <section id="puppy" className="section alt kit-sec">
          <div className="wrap kit-row">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(pOpts[0].img)} alt="Mylopaws Puppy Adoption Kit" width={600} height={600} className="kit-img" />
            </div>
            <div>
              <p className="eyebrow">For puppies, 2 to 6 months</p>
              <h2>Puppy Adoption Kit</h2>
              <p>Everything a new puppy needs in the first month: gentle puppy food, soft treats for training, a puppy-safe shampoo, wipes for between baths, a multivitamin, a collar, a leash and toys to chew instead of your shoes.</p>
              <KitBuy options={pOpts} category="Adoption Kits" start={1} list="Adoption kit page" />
              <KitInside parts={pParts} bySize />
            </div>
          </div>
        </section>
      )}

      {aOpts.length > 0 && (
        <section id="adult" className="section kit-sec">
          <div className="wrap kit-row">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={imgSrc(aOpts[0].img)} alt="Mylopaws Adult Dog Adoption Kit" width={600} height={600} className="kit-img" />
            </div>
            <div>
              <p className="eyebrow">For adopted adult dogs</p>
              <h2>Adult Dog Adoption Kit</h2>
              <p>For a rescue or an older dog coming home: adult food, dental sticks and treats, a gentle shampoo and slicker brush, tick and flea spray and powder, a floor cleaner, and a harness, collar and leash for safe walks.</p>
              <KitBuy options={aOpts} category="Adoption Kits" start={1} list="Adoption kit page" />
              <KitInside parts={aParts} bySize />
            </div>
          </div>
        </section>
      )}

      <section id="ebook" className="section alt"><div className="wrap"><EbookBlurb cover={imagesOf(ebook ?? { images: null, image_url: '/shop/p/pawprints-of-love-ebook-1.webp' })[0]} standalone={ebook ? sell(ebook) : null} /></div></section>

      <section id="vet" className="section tight"><div className="wrap"><ConsultBlurb /></div></section>

      <section className="section tight">
        <div className="wrap narrow">
          <h2>Safe by design</h2>
          <p>The kits have <b>no prescription medicines and no dewormers</b>. Deworming and vaccines depend on your dog&rsquo;s age, weight and health, so your vet should decide them. The Puppy Kit has no tick and flea products, because most are not meant for young puppies. If your dog seems unwell, please see a vet in person.</p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap narrow">
          <h2>Questions about the Adoption Kits</h2>
          <Faq items={KIT_FAQ} />
        </div>
      </section>

      <CtaBand title={<>Not sure which kit <em>fits</em>?</>} text="Tell us your dog’s breed and age on WhatsApp and we’ll pick the right kit and size." href={shopLink('Hi Mylopaws, I just adopted a dog. Which Adoption Kit should I get?')} label="Ask on WhatsApp" />
      <JsonLd data={[
        ...(pOpts[0] ? [productSchema('Mylopaws Puppy Adoption Kit', `${url}#puppy`, pOpts[0].img, 'Puppy food, treats, shampoo, wipes, multivitamin, collar, leash and toys, plus the Pawprints of Love e-book. GST and delivery across India included.', pPrice, pHigh)] : []),
        ...(aOpts[0] ? [productSchema('Mylopaws Adult Dog Adoption Kit', `${url}#adult`, aOpts[0].img, 'Adult dog food, treats, dental sticks, shampoo, brush, tick and flea care, harness, collar and leash, plus the Pawprints of Love e-book. GST and delivery across India included.', aPrice, aHigh)] : []),
        faqSchema(KIT_FAQ),
        breadcrumbSchema([{ name: 'Shopping', path: '/shopping/' }, { name: 'Adoption Kits', path: KIT_PAGE }]),
      ]} />
    </>
  );
}
