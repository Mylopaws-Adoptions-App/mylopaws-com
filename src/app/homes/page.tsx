import Link from 'next/link';
import { QuickAnswer, CtaBand, Faq, JsonLd, PageHero, Slot, faqSchema } from '@/components/Blocks';
import { Arrow } from '@/components/Icons';
import { CONTACT, bookLink } from '@/lib/site';
import { breadcrumbSchema, meta, serviceSchema } from '@/lib/seo';

export const metadata = meta({
  title: 'Mylopaws Homes: Curated Home Cat Boarding in Bangalore',
  description: 'Mylopaws Homes connects Bangalore pet parents with curated, credible cat boarders who look after cats in their own loving homes.',
  path: '/homes/',
});

const FAQ = [
  { q: 'How does Mylopaws Homes work?', a: 'We work with a curated group of cat boarders in Bangalore who look after cats in their own homes. Tell us your dates and your cat’s needs, and we connect you with a boarder who fits.' },
  { q: 'Is Mylopaws Homes a cattery?', a: 'No. Your cat stays in a real home with a boarder we know and trust, not in a cattery or a row of cages.' },
  { q: 'Do you board dogs?', a: 'Mylopaws Homes is for cats right now. Tell us about your dog on WhatsApp and we will let you know if that changes.' },
  { q: 'What should I pack?', a: 'Your cat’s usual food, litter preference, any medication, and something that smells of home, like a blanket or toy.' },
  { q: 'Will I get updates?', a: 'Agree on updates with your boarder when you book. We stay reachable on WhatsApp through the stay.' },
  { q: 'What does my cat need before a stay?', a: 'Up-to-date vaccinations and deworming, and a quick chat with us about temperament, diet and health.' },
  { q: 'Can you pick my cat up?', a: 'Yes. Mylopaws Travel can collect and drop your cat in a carrier.' },
];

export default function HomesPage() {
  return (
    <>
      <PageHero sol="homes"
        crumbs={[{ label: 'Homes' }]}
        eyebrow="Mylopaws Homes · Curated cat boarders"
        title={<>A home, <em>not</em> a kennel.</>}
        lead="We connect Bangalore pet parents with curated, credible cat boarders: real people who look after cats in their own loving homes."
      >
        <div className="btn-row">
          <a className="btn btn-primary" href={bookLink('homes')}>Book a stay <Arrow /></a>
          <Link className="btn btn-ghost" href="/travel/">Add a pick-up</Link>
        </div>
      </PageHero>
      <QuickAnswer q="Where can I leave my cat when I travel from Bangalore?">Mylopaws Homes connects you with curated, credible cat boarders in Bangalore who look after cats in their own loving homes, not catteries. Tell us your dates on WhatsApp at {CONTACT.homes.phone} and we match you with a boarder who fits your cat.</QuickAnswer>
      <section className="section">
        <div className="wrap split">
          <Slot src="/images/cat-dog-sleeping.webp" alt="A cat and a dog sleeping close together" caption="Cats don’t like change. So we change as little as possible." tone="y" />
          <div>
            <div className="eyebrow">Why a home, not a cattery</div>
            <h2>Built for the most <em>particular</em> guests.</h2>
            <p className="lead">Cats find cages, noise and strange routines stressful. So we work only with boarders who look after cats in their own homes, and every boarder is hand-picked by our team.</p>
            <ul className="ticks" style={{ marginTop: 20 }}>
              <li>Curated boarders: credible, authentic and loved homes</li>
              <li>A real home, never rows of cages</li>
              <li>Your cat&rsquo;s own food, schedule and litter habits</li>
              <li>One team on WhatsApp from booking to homecoming</li>
              <li>Pick-up and drop with Mylopaws Travel</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section ink pattern">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">How a stay works</div>
            <h2>From booking to <em>homecoming.</em></h2>
          </div>
          <div className="steps">
            <div className="step"><div><h3>Message us on WhatsApp</h3><p>Dates, your cat&rsquo;s details and any special needs.</p></div></div>
            <div className="step"><div><h3>We match a boarder</h3><p>We go over food, health and temperament, then connect you with a curated boarder who fits.</p></div></div>
            <div className="step"><div><h3>Settle in</h3><p>Drop off, or Mylopaws Travel picks up. Your boarder keeps your cat&rsquo;s routine as close to home as they can.</p></div></div>
            <div className="step"><div><h3>Stay in touch</h3><p>Updates as agreed with your boarder, then a calm ride home.</p></div></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">Questions</div>
            <h2>Homes, <em>answered.</em></h2>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>
      <CtaBand title={<>Going away? <em>We&rsquo;ve</em> got them.</>} text="Message us on WhatsApp and we will confirm everything with you." href={bookLink('homes')} label="Book Homes" />
      <JsonLd data={[serviceSchema('Mylopaws Homes: curated home cat boarding', '/homes/', 'Mylopaws Homes connects pet parents in Bangalore with curated, credible cat boarders who look after cats in their own homes.'), faqSchema(FAQ), breadcrumbSchema([{ name: 'Homes', path: '/homes/' }])]} />
    </>
  );
}
