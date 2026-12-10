import Link from 'next/link';
import { inr, imgSrc } from '@/lib/shop-core';
import { EBOOK_PAGE, type KitPart } from '@/lib/kits';

export const SIZE_HINT: Record<string, string> = {
  Small: 'Small: for Shih Tzu, Pug, Lhasa Apso, Maltese and other small breeds.',
  Medium: 'Medium: for Indie, Beagle, Cocker Spaniel and other medium breeds.',
  Large: 'Large: for Labrador, Golden Retriever, German Shepherd, Husky and other large breeds.',
};
const VET_WA = `https://wa.me/919071091699?text=${encodeURIComponent('Hi Mylopaws, I have a question about the Adoption Kit.')}`;

/** "What's inside" list from kit_contents. Size-specific rows are shown per size when `bySize` is set. */
export function KitInside({ parts, bySize }: { parts: KitPart[]; bySize?: boolean }) {
  const common = parts.filter((p) => !p.size && !p.bonus);
  const sized = parts.filter((p) => p.size);
  const bonus = parts.filter((p) => p.bonus);
  const sizes = [...new Set(sized.map((p) => p.size as string))];
  const row = (p: KitPart) => <li key={`${p.kit_family}-${p.sort}-${p.size ?? ''}`}>{p.qty > 1 ? `${p.qty} × ` : ''}{p.label}{p.digital ? <span className="tag g">Instant download</span> : null}</li>;
  return (
    <div className="kit-inside">
      <h3>What&rsquo;s inside</h3>
      <ul className="ticks">{common.map(row)}</ul>
      {bySize && sizes.length > 0 && (
        <div className="kit-sizes">
          <p className="pb-lab">Changes by size</p>
          <dl>{sizes.map((s) => <div key={s}><dt>{s}</dt><dd>{sized.filter((p) => p.size === s).map((p) => `${p.qty > 1 ? `${p.qty} × ` : ''}${p.label}`).join(', ')}</dd></div>)}</dl>
        </div>
      )}
      {!bySize && sized.length > 0 && <ul className="ticks">{sized.map(row)}</ul>}
      {bonus.length > 0 && <ul className="ticks bonus">{bonus.map(row)}</ul>}
    </div>
  );
}

export function KitTrust() {
  return (
    <ul className="kit-trust">
      <li><b>E-book included</b><span>Pawprints of Love, a 30-day plan</span></li>
      <li><b>Delivery included</b><span>Anywhere in India</span></li>
      <li><b>GST included</b><span>The price you see is what you pay</span></li>
      <li><b>No medicines</b><span>Your vet decides those</span></li>
    </ul>
  );
}

export function EbookBlurb({ cover, standalone }: { cover: string; standalone?: number | null }) {
  return (
    <div className="kit-row">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imgSrc(cover)} alt="Pawprints of Love e-book cover" width={420} height={420} loading="lazy" className="kit-img" />
      <div>
        <p className="eyebrow">Included in every kit</p>
        <h2>Pawprints of Love, the 30-day guide</h2>
        <p>Our 109-page e-book walks you through your first month with a new dog, one day at a time. It is written by the Mylopaws team for first-time pet parents in India.</p>
        <ul className="ticks">
          <li>Level 1: basic training for a strong start (home, family, toilet, crate and leash)</li>
          <li>Level 2 and 3: building your routine and your bond</li>
          <li>Level 4: health basics, vaccines and vet visits</li>
          <li>Answers to the questions new pet parents ask most</li>
        </ul>
        <p className="muted small">Instant PDF download after payment. Your copy carries your name.{standalone ? ` Also sold on its own for ${inr(standalone)}.` : ''}</p>
        <Link className="btn btn-ghost" href={EBOOK_PAGE}>About the e-book</Link>
      </div>
    </div>
  );
}

export function ConsultBlurb() {
  return (
    <div className="vetstrip">
      <div>
        <h2>Questions for a vet?</h2>
        <p>Our vet is on WhatsApp every day for video consults (₹650, booked separately). Ask about food, vaccines, deworming, ticks or anything that worries you.</p>
      </div>
      <a className="btn btn-yellow" href={VET_WA}>Ask us on WhatsApp</a>
    </div>
  );
}

export const KIT_FAQ = [
  { q: 'What is in the Mylopaws Adoption Kit?', a: 'The Puppy Kit has Zippy Starter puppy food (1.2 kg), two packs of Chick’n Stix treats, Lozalo Puppy Shampoo, pet wet wipes, Canitone Junior multivitamin syrup, a collar and leash in your size and squeaky toys. The Adult Dog Kit has Zippy Adult food (1.2 kg), dental sticks and treats, an aloe vera and tea tree shampoo, a slicker brush, MyShootix tick and flea spray and powder, a floor cleaner, a harness, collar and leash in your size and a squeaky toy. Both kits include the Pawprints of Love e-book.' },
  { q: 'How much does the Adoption Kit cost?', a: 'The Puppy Adoption Kit is ₹2,299 (Small), ₹2,399 (Medium) or ₹2,499 (Large). The Adult Dog Adoption Kit is ₹2,799, ₹2,899 or ₹2,999. Prices include 18% GST, delivery anywhere in India and the e-book.' },
  { q: 'Which size should I pick?', a: 'Pick by breed. Small suits Shih Tzu, Pug, Lhasa Apso and Maltese. Medium suits Indie, Beagle and Cocker Spaniel. Large suits Labrador, Golden Retriever, German Shepherd and Husky. Not sure? Message us on WhatsApp with your dog’s breed and age.' },
  { q: 'Do you deliver outside Bangalore?', a: 'Yes. The Adoption Kits ship anywhere in India by courier, usually within 1 to 2 days of your order, and delivery is included in the price. Our other shop products are delivered in Bangalore only.' },
  { q: 'How do I get the e-book?', a: 'Right after payment, a download button appears on your order page, and we send the link on WhatsApp too. The link works for 7 days, and you can get a fresh one from your order page any time.' },
  { q: 'Can I talk to a vet?', a: 'Yes. Our vet does video consults on WhatsApp for ₹650, booked separately. Message us at +91 90710 91699.' },
  { q: 'Does the kit include a dewormer, vaccines or medicines?', a: 'No. Deworming and vaccines depend on your dog’s age, weight and health, so your vet should decide them. The Puppy Kit also has no tick and flea products, because most are not meant for young puppies.' },
  { q: 'Can I gift an Adoption Kit?', a: 'Yes. Enter the new pet parent’s name, phone number and address at checkout. The e-book link goes to that phone number.' },
];
