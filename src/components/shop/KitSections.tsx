import Link from 'next/link';
import { inr, imgSrc } from '@/lib/shop-core';
import { EBOOK_PAGE, VET_CONSULT_VALUE, type KitPart } from '@/lib/kits';

export const SIZE_HINT: Record<string, string> = {
  Small: 'Small: for Shih Tzu, Pug, Lhasa Apso, Maltese and other small breeds.',
  Medium: 'Medium: for Indie, Beagle, Cocker Spaniel and other medium breeds.',
  Large: 'Large: for Labrador, Golden Retriever, German Shepherd, Husky and other large breeds.',
};
const VET_WA = `https://wa.me/919071091699?text=${encodeURIComponent('Hi Mylopaws, I have a question about the Adoption Kit and the free vet consult.')}`;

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

/** Honest savings box: goods at MRP plus the vet consult at its usual price. */
export function SavingsBox({ goods, price, label }: { goods: number; price: number; label?: string }) {
  const worth = goods + VET_CONSULT_VALUE;
  const save = Math.max(0, worth - price);
  return (
    <div className="save-box" aria-label="What you save">
      <div><span>Products at MRP{label ? ` (${label})` : ''}</span><b>{inr(goods)}</b></div>
      <div><span>Vet video consult</span><b>{inr(VET_CONSULT_VALUE)}</b></div>
      <div><span>Pawprints of Love e-book</span><b>Included</b></div>
      <div><span>Delivery across India</span><b>Free</b></div>
      <div className="tot"><span>Kit price</span><b>{inr(price)}</b></div>
      {save > 0 && <p className="save-line">You save <b>{inr(save)}</b> ({Math.round((save / worth) * 100)}%) compared with buying these separately and booking a consult.</p>}
    </div>
  );
}

export function KitTrust() {
  return (
    <ul className="kit-trust">
      <li><b>Free e-book</b><span>Pawprints of Love, a 30-day plan</span></li>
      <li><b>Free vet consult</b><span>Video call on WhatsApp</span></li>
      <li><b>Free delivery</b><span>Anywhere in India</span></li>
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
        <p className="eyebrow">Free in every kit</p>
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
        <h2>A free vet video consult, included</h2>
        <p>Every kit comes with one free video consult with our vet on WhatsApp (usually {inr(VET_CONSULT_VALUE)}). Ask about food, vaccines, deworming, ticks or anything that worries you. After you order, message us with your order number and we will book a time.</p>
      </div>
      <a className="btn btn-yellow" href={VET_WA}>Ask us on WhatsApp</a>
    </div>
  );
}

export const KIT_FAQ = [
  { q: 'What is in the Mylopaws Adoption Kit?', a: 'The Puppy Kit has Zippy Starter puppy food (1.2 kg), two packs of Chick’n Stix treats, Lozalo Puppy Shampoo, pet wet wipes, Canitone Junior multivitamin syrup, a collar and leash in your size and squeaky toys. The Adult Dog Kit has Zippy Adult food (1.2 kg), dental sticks and treats, an aloe vera and tea tree shampoo, a slicker brush, MyShootix tick and flea spray and powder, a floor cleaner, a harness, collar and leash in your size and a squeaky toy. Both kits include the Pawprints of Love e-book and a free vet video consult.' },
  { q: 'How much does the Adoption Kit cost?', a: 'The Puppy Adoption Kit is ₹2,099 and the Adult Dog Adoption Kit is ₹2,599, in any size. Delivery is free anywhere in India, and the e-book and vet consult are included.' },
  { q: 'Which size should I pick?', a: 'Pick by breed. Small suits Shih Tzu, Pug, Lhasa Apso and Maltese. Medium suits Indie, Beagle and Cocker Spaniel. Large suits Labrador, Golden Retriever, German Shepherd and Husky. Not sure? Message us on WhatsApp with your dog’s breed and age.' },
  { q: 'Do you deliver outside Bangalore?', a: 'Yes. The Adoption Kits and the e-book ship free across India by courier, usually within 1 to 2 days of your order. Our other shop products are delivered in Bangalore only.' },
  { q: 'How do I get the e-book?', a: 'Right after payment, a download button appears on your order page, and we send the link on WhatsApp too. The link works for 7 days, and you can get a fresh one from your order page any time.' },
  { q: 'How does the free vet consult work?', a: 'After you order, message us on WhatsApp at +91 90710 91699 with your order number. We book a video call with our vet at a time that suits you.' },
  { q: 'Does the kit include a dewormer, vaccines or medicines?', a: 'No. Deworming and vaccines depend on your dog’s age, weight and health, so your vet should decide them. Use the free vet consult to plan both. The Puppy Kit also has no tick and flea products, because most are not meant for young puppies.' },
  { q: 'Can I gift an Adoption Kit?', a: 'Yes. Enter the new pet parent’s name, phone number and address at checkout. The e-book link goes to that phone number.' },
];
