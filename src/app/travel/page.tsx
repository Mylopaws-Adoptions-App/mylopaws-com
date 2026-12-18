import Link from 'next/link';
import { QuickAnswer, CtaBand, Faq, JsonLd, PageHero, Slot, faqSchema } from '@/components/Blocks';
import { Arrow, Car, Clock } from '@/components/Icons';
import { TRAVEL } from '@/lib/travel';
import { CONTACT, FARES, NUMBERS, bookLink } from '@/lib/site';
import { breadcrumbSchema, meta, travelSchema } from '@/lib/seo';
import { postsIn } from '@/lib/posts';

export const metadata = meta({
  title: 'Mylopaws Travel: Pet-Friendly Cabs in Bangalore',
  description: 'Pet cabs in Bangalore for dogs and cats from ₹50/km: city rides, vet visits, airport transfers and outstation trips, 6 am to midnight.',
  path: '/travel/',
});

const FAQ = [
  { q: 'Why not just take a regular cab?', a: 'Many ride-hailing drivers refuse or cancel when they see a pet, and their cars are not prepared for one. Our cabs are booked for pets, every time.' },
  { q: 'What are your hours?', a: 'Every day from 6 am to midnight. For earlier or later trips, ask us and we will try to arrange it.' },
  { q: 'Can I travel with my pet?', a: 'Yes, most pet parents ride along. We can also take your pet alone to the salon, boarding, the vet or family.' },
  { q: 'Can you take my pet alone, without me?', a: 'Yes. Mylopaws Travel does solo pet rides: we pick your pet up and hand them over at boarding, the groomer, the vet or family. Ride-hailing pet options such as Uber Pet and Rapido pet autos need you to ride along.' },
  { q: 'How much does a pet cab cost?', a: `₹${FARES.oneWayPerKm} per km for a one-way trip and ₹${FARES.roundTripPerKm} per km for a round trip, with distance measured from pick-up to drop. Waiting at the drop, if you need it, is ₹${FARES.waitingPerHour} per hour. A 10 km one-way ride costs ₹${10 * FARES.oneWayPerKm}. We confirm the fare on WhatsApp before the trip.` },
  { q: 'Do you go outside Bangalore?', a: 'Yes, anywhere in India by road, from weekend getaways to full relocations.' },
  { q: 'Do you carry cats and other pets?', a: 'Yes: dogs, cats and small pets. Cats should travel in a carrier.' },
  { q: 'Can you carry large or senior dogs?', a: 'Yes. Tell us your dog’s size and mobility when you book, and we send the right vehicle. You board and deboard your dog at the cab, and our driver ensures a safe journey.' },
  { q: 'Do you pick up from my door?', a: 'You board and deboard your pet at the cab, on a collar and leash (cats in a carrier), and our driver ensures a safe journey. There is no separate pet handler.' },
  { q: 'Is this an ambulance service?', a: 'No. We are a pet cab. In a life-threatening emergency, call your vet first and take the fastest route.' },
];

export default function TravelPage() {
  // The most-read travel guides, linked by hand (internal links lift the posts that already rank).
  const picks = ['pet-friendly-resorts-near-bangalore', 'pet-friendly-resorts-near-bangalore-coorg-chikmagalur', 'dog-friendly-routes-bangalore-coorg-ooty-chikmagalur', 'outstation-travel-pet-bangalore-checklist'];
  const posts = picks.map((slug) => postsIn('travel').find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  return (
    <>
      <PageHero sol="travel"
        crumbs={[{ label: 'Travel' }]}
        eyebrow="Mylopaws Travel · Bangalore"
        title={<>Pet cabs that <em>never</em> refuse a dog.</>}
        lead="Dedicated pet-friendly cabs across Bangalore and to anywhere in India. Prepared vehicles, patient drivers, and a trip planned around your pet."
      >
        <div className="btn-row">
          <a className="btn btn-primary" href={bookLink('travel')}>Book a pet cab <Arrow /></a>
          <a className="btn btn-ghost" href={`tel:${CONTACT.travel.phone.replace(/\s/g, '')}`}>Call {CONTACT.travel.phone}</a>
        </div>
      </PageHero>
      <QuickAnswer q="What is the best pet cab service in Bangalore?">Mylopaws Travel has run {NUMBERS.travelTrips} dedicated pet-friendly cab trips across Bangalore. It runs every day from 6 am to midnight, with drivers who expect dogs, cats and crates. It covers city rides, vet visits, Bangalore airport (BLR) transfers and outstation road trips, at ₹{FARES.oneWayPerKm} per km one way or ₹{FARES.roundTripPerKm} per km for a round trip, booked on WhatsApp at {CONTACT.travel.phone}.</QuickAnswer>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div>
              <div className="eyebrow">Four ways we move pets</div>
              <h2>Wherever your pet <em>needs</em> to go.</h2>
            </div>
            <p className="lead">City rides, the vet, the airport or a road trip across states. Same prepared cabs, same patient drivers.</p>
          </div>
          <div className="grid grid-4">
            {TRAVEL.map((t, i) => (
              <Link key={t.slug} className="card" href={`/${t.slug}/`}>
                <span className="num">0{i + 1}</span>
                <h3>{t.name}</h3>
                <p>{t.short}</p>
                <span className="more">Details <Arrow size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section tight" id="fares">
        <div className="wrap">
          <div className="eyebrow">Fares</div>
          <h2>Simple, <em>per-km</em> pricing.</h2>
          <div className="grid grid-3" style={{ marginTop: 16 }}>
            <div className="card"><h3>₹{FARES.oneWayPerKm} / km</h3><p>One-way trip. Distance is measured from pick-up to drop.</p></div>
            <div className="card"><h3>₹{FARES.roundTripPerKm} / km</h3><p>Round trip: we take your pet there and bring them back.</p></div>
            <div className="card"><h3>₹{FARES.waitingPerHour} / hour</h3><p>Waiting at the drop, only if you need it (a vet visit or grooming session, say).</p></div>
          </div>
          <p className="muted" style={{ marginTop: 16 }}>Example: a 10 km one-way ride costs ₹{10 * FARES.oneWayPerKm}. We confirm the fare on WhatsApp before every trip.</p>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap split">
          <Slot src="/images/travel-air.webp" alt="Travelling with a pet" caption="Seat covers, space for crates, and a driver who expected fur." />
          <div>
            <div className="eyebrow">What makes it different</div>
            <h2>A cab built for the <em>passenger</em> with four legs.</h2>
            <ul className="ticks" style={{ marginTop: 20 }}>
              <li>Booked for pets, so no refusals or gate cancellations</li>
              <li>Seat protection, ventilation and room for crates and carriers</li>
              <li>Drivers trained to handle anxious, large and senior pets</li>
              <li>Breaks for water and walks on longer trips</li>
              <li>Dogs of every size, and cats in carriers</li>
            </ul>
            <p className="muted" style={{ marginTop: 22, display: 'flex', gap: 10, alignItems: 'center' }}><Clock /> {CONTACT.travel.hours}</p>
          </div>
        </div>
      </section>

      <section className="section ink pattern">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">How booking works</div>
            <h2>Three steps, <em>no</em> surprises.</h2>
          </div>
          <div className="steps">
            <div className="step"><div><h3>Message us on WhatsApp</h3><p>Pick-up, drop, date and a few details about your pet.</p></div></div>
            <div className="step"><div><h3>Confirm on WhatsApp</h3><p>Our Travel team confirms timing and your quote.</p></div></div>
            <div className="step"><div><h3>Ride</h3><p>Your driver arrives prepared. You track the trip and we stay reachable.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow">Questions</div>
            <h2>Travel, <em>answered.</em></h2>
            <p className="lead">Planning a trip out of town? Start with our <Link href="/outstation-travel-pet-bangalore-checklist/">outstation checklist</Link> and <Link href="/pet-friendly-resorts-near-bangalore/">pet-friendly resorts guide</Link>.</p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <section className="section tight alt">
        <div className="wrap">
          <div className="eyebrow">Popular travel guides</div>
          <div className="grid grid-4" style={{ marginTop: 8 }}>
            {posts.map((p) => (
              <Link key={p.slug} className="card" href={`/${p.slug}/`}>
                <Car size={26} />
                <h3>{p.title}</h3>
                <span className="more">{p.readMins} min read <Arrow size={14} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title={<>Where are you <em>headed?</em></>} text="Message us on WhatsApp and we will plan the ride around your pet." href={bookLink('travel')} label="Book a pet cab" />
      <JsonLd data={[travelSchema, faqSchema(FAQ), breadcrumbSchema([{ name: 'Travel', path: '/travel/' }])]} />
    </>
  );
}
