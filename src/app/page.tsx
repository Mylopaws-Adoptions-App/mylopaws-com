import Link from 'next/link';
import { Arrow, Bag, Car, Home, Leaf, Paw } from '@/components/Icons';
import { CtaBand, Faq, JsonLd, Photo, faqSchema, photo } from '@/components/Blocks';
import { CountUp, Reveal, TiltLink } from '@/components/Motion';
import { VideoHero } from '@/components/VideoHero';
import { HERO_CLIPS } from '@/lib/media';
import { bookLink } from '@/lib/site';
import { meta } from '@/lib/seo';
import { allPosts, CATEGORIES } from '@/lib/posts';
import { THERAPIES } from '@/lib/therapies';
import { catalogue } from '@/lib/shop';
import { BookMenu } from '@/components/BookMenu';
import { SocialHub } from '@/components/Social';

export const revalidate = 3600;

export const metadata = meta({
  title: 'Mylopaws: Pet Travel, Dermacare, Homes & Shopping',
  description: 'Pet-friendly cabs, skin and fur therapies, home-style cat boarding and a pet store that delivers in Bangalore. One platform for strong, tightly bonded pawfamilies.',
  path: '/',
});

const FAQ = [
  { q: 'What is Mylopaws?', a: 'Mylopaws is a Bangalore pet solutions platform. Our vision is creating strong and tightly bonded pawfamilies, so we solve the moments that get in the way: getting your pet somewhere, keeping their skin and fur healthy, caring for them when you travel, and getting the right products to your door.' },
  { q: 'Which areas of Bangalore do you serve?', a: 'Mylopaws Travel covers all of Bangalore and outstation trips across India. Dermacare runs from our salon in HSR Layout, with doorstep sessions in many areas. Homes is in Bangalore, and Mylopaws Shopping delivers across the city.' },
  { q: 'How do I book?', a: 'Message the right team on WhatsApp: Travel on +91 90366 08453, Dermacare on +91 91489 35441, and Homes or Shopping on +91 90710 91699. A real person replies and confirms everything with you.' },
  { q: 'How much does it cost?', a: 'Dermacare grooming plans are listed with prices on the Dermacare page, with a plan finder that shows what you save. Cab trips, therapies and boarding depend on your pet, route and needs, so we quote on WhatsApp once we know the details.' },
  { q: 'Do you work with cats too?', a: 'Yes. Cats ride in our cabs, get Dermacare therapies, shop for food and care, and Mylopaws Homes connects you with curated cat boarders who look after cats in their own homes.' },
];

export default async function HomePage() {
  // Featured on the home page: the guides Bangalore pet parents search for most.
  const featured = ['pet-friendly-resorts-near-bangalore', 'vet-hospitals-bangalore-by-area', 'puppy-vaccination-schedule-india-bangalore'];
  const posts = featured.map((slug) => allPosts().find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const products = (await catalogue()).length;
  const productStat = products >= 50 ? Math.floor(products / 50) * 50 : 0;

  const nodes = [
    { href: '/travel/', sol: 'travel', title: 'Travel', sub: 'Cabs that expect a dog', icon: <Car size={24} /> },
    { href: '/dermacare/', sol: 'dermacare', title: 'Dermacare', sub: 'Skin & fur, treated', icon: <Leaf size={24} /> },
    { href: '/homes/', sol: 'homes', title: 'Homes', sub: 'A home while you travel', icon: <Home size={24} /> },
    { href: '/shopping/', sol: 'shopping', title: 'Shopping', sub: 'Pet supplies, delivered', icon: <Bag size={24} /> },
  ];

  return (
    <>
      <VideoHero
        clips={HERO_CLIPS}
        eyebrow="Mylopaws: A Solution Driven Platform"
        title="Creating strong & tightly bonded"
        accent="pawfamilies."
        lead="Everything that keeps you and your pet close, solved in one place: a cab that welcomes your dog, therapies that heal the skin, a calm home when you travel, and the right medicines at your door."
        actions={
          <>
            <BookMenu label="Book on WhatsApp" tone="yellow" up />
            <a className="btn btn-light" href="#solutions">Explore the solutions</a>
          </>
        }
        tabs={nodes.map((n) => ({ sol: n.sol, href: n.href, name: n.title, short: n.sub, icon: n.icon }))}
      />

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[0, 1].map((k) =>
            ['Cabs that never refuse a dog', `${THERAPIES.length} specialist skin & fur therapies`, 'Home-style cat boarding', 'Vet-prescribed medicines, delivered', 'Booked on WhatsApp', 'A real person replies', 'Made in Bengaluru'].map((t) => (
              <span key={`${k}-${t}`}><Paw /> {t}</span>
            )),
          )}
        </div>
      </div>

      <section className="section" id="solutions">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow" data-n="01">Four solutions, one promise</div>
              <h2>Built around the <em>bond</em>, not the booking.</h2>
            </div>
            <p className="lead">The moments that strain life with a pet are practical ones. We built a dedicated solution for each, run by people who specialise in it.</p>
          </Reveal>
          <div className="sols">
            <TiltLink href="/travel/" className="sol" sol="travel" ariaLabel="Mylopaws Travel: pet-friendly cabs">
              <div className="sol-photo">
                <Photo src={photo('/images/travel-hiker.webp')} alt="A hiker on a trail with two dogs" />
                <div className="sol-top">
                  <span className="sol-ico"><Car size={26} /></span>
                  <span className="sol-go"><Arrow /></span>
                </div>
              </div>
              <div className="sol-body">
                <h3>Travel</h3>
                <p>Dedicated pet cabs and drivers who expect fur, crates and the occasional nervous passenger. Vet visits, airport runs and road trips across India.</p>
                <div className="chips"><span>City rides</span><span>Vet visits</span><span>Airport (BLR)</span><span>Outstation</span></div>
              </div>
            </TiltLink>
            <TiltLink href="/dermacare/" className="sol" sol="dermacare" ariaLabel="Mylopaws Dermacare: skin and fur therapies">
              <div className="sol-photo">
                <Photo src={photo('/images/vet-cat.webp')} alt="A Mylopaws specialist checking a cat" />
                <div className="sol-top">
                  <span className="sol-ico"><Leaf size={26} /></span>
                  <span className="sol-go"><Arrow /></span>
                </div>
              </div>
              <div className="sol-body">
                <h3>Dermacare</h3>
                <p>{THERAPIES.length} therapies for ticks, infections, allergies, shedding and dull fur. HSR Layout salon or at your door.</p>
                <div className="chips"><span>Ticks &amp; fleas</span><span>Skin infections</span><span>Shedding</span><span>At your door</span></div>
              </div>
            </TiltLink>
            <TiltLink href="/homes/" className="sol" sol="homes" ariaLabel="Mylopaws Homes: curated home cat boarders">
              <div className="sol-photo">
                <Photo src={photo('/images/cat-dog-sleeping.webp')} alt="A dog and a cat sleeping close together" />
                <div className="sol-top">
                  <span className="sol-ico"><Home size={26} /></span>
                  <span className="sol-go"><Arrow /></span>
                </div>
              </div>
              <div className="sol-body">
                <h3>Homes</h3>
                <p>A calm, home-style stay for your cat while you are away: familiar food, quiet spaces and updates every day.</p>
                <div className="chips"><span>Home-style stays</span><span>Familiar food</span><span>Daily updates</span></div>
              </div>
            </TiltLink>
            <TiltLink href="/shopping/" className="sol" sol="shopping" ariaLabel="Mylopaws Shopping: pet supplies delivered">
              <div className="sol-photo">
                <Photo src={photo('/photos/shopping-treats.webp')} alt="A dog and a black cat looking up at a treat" />
                <div className="sol-top">
                  <span className="sol-ico"><Bag size={26} /></span>
                  <span className="sol-go"><Arrow /></span>
                </div>
              </div>
              <div className="sol-body">
                <h3>Shopping</h3>
                <p>Everything your pet needs, delivered: food and treats, grooming, hygiene, tick and flea care, supplements and vet medicines, across Bangalore or ready to collect in HSR Layout.</p>
                <div className="chips"><span>Food &amp; treats</span><span>Grooming</span><span>Tick &amp; flea</span><span>Health care</span></div>
              </div>
            </TiltLink>
          </div>
        </div>
      </section>

      <section className="section tight" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <div className="stats">
              <div className="stat"><CountUp value={4} /><span>solutions on one platform</span></div>
              <div className="stat"><CountUp value={THERAPIES.length} /><span>specialist skin &amp; fur therapies</span></div>
              <div className="stat"><CountUp value={18} suffix=" hrs" /><span>a day of pet cabs, 6 am to midnight</span></div>
              {productStat ? (
                <div className="stat"><CountUp value={productStat} suffix="+" /><span>pet products to shop</span></div>
              ) : (
                <div className="stat"><b>3</b><span>WhatsApp lines, one per team</span></div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section ink">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow" data-n="02">Why pawfamilies stay with us</div>
              <h2>Solutions, not <em>services.</em></h2>
            </div>
            <p className="lead">A service does a job. A solution removes the reason you were worried in the first place.</p>
          </Reveal>
          <div className="pillars">
            <Reveal className="pillar" delay={0}>
              <b>01</b>
              <h3>Specialists for each need</h3>
              <p>Drivers who handle pets every day. Dermacare specialists who read skin before they touch it. A shop that stocks what your pet actually needs.</p>
            </Reveal>
            <Reveal className="pillar" delay={120}>
              <b>02</b>
              <h3>Built for Bangalore</h3>
              <p>Monsoon ticks, apartment life, airport runs at 4 am and weekend drives to Coorg. Our solutions are shaped by how this city lives with pets.</p>
            </Reveal>
            <Reveal className="pillar" delay={240}>
              <b>03</b>
              <h3>One team per solution</h3>
              <p>Each solution has its own WhatsApp line, answered by the people who run it. No call centres, no bots, no surprises.</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow" data-n="03">How booking works</div>
              <h2>Three steps to a <em>calmer</em> pet.</h2>
            </div>
            <p className="lead">No app to download, no forms. You message the team for what you need, and a specialist takes it from there.</p>
          </Reveal>
          <div className="split">
            <Reveal>
              <div className="slot">
                <Photo src={photo('/images/vet-dog.webp')} alt="A Mylopaws specialist with a pet" />
                <div className="slot-cap">A specialist reads every message.</div>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="steps">
                <div className="step"><div><h3>Message the right team</h3><p>Travel, Dermacare, Homes or Shopping. Tell us about your pet and what you need.</p></div></div>
                <div className="step"><div><h3>We confirm the details</h3><p>A specialist checks the details, answers questions and shares a quote.</p></div></div>
                <div className="step"><div><h3>Your pet is looked after</h3><p>The right person, the right vehicle or the right therapy, with updates along the way.</p></div></div>
              </div>
              <div className="btn-row" style={{ marginTop: 28 }}>
                <BookMenu label="Book on WhatsApp" />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section alt">
        <div className="wrap">
          <Reveal className="section-head">
            <div>
              <div className="eyebrow" data-n="04">Pawprints: our guides</div>
              <h2>Learn before you <em>book.</em></h2>
            </div>
            <div>
              <p className="lead">The guides Bangalore pet parents use most: pet-friendly getaways, vet hospitals by area, your puppy&rsquo;s vaccinations, ticks and itching, and more.</p>
              <p style={{ marginTop: 18 }}><Link className="btn btn-ghost" href="/pawprints/">All articles <Arrow /></Link></p>
            </div>
          </Reveal>
          <div className="grid grid-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i * 100}>
                <Link className="card" href={`/${p.slug}/`} style={{ height: '100%' }}>
                  <span className="tag">{CATEGORIES[p.category].name}</span>
                  <h3>{p.title}</h3>
                  <p>{p.excerpt}</p>
                  <span className="more">{p.readMins} min read <Arrow size={14} /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SocialHub n="05" />

      <section className="section">
        <div className="wrap split" style={{ alignItems: 'start' }}>
          <div>
            <div className="eyebrow" data-n="06">Questions, answered</div>
            <h2>Good to <em>know.</em></h2>
            <p className="lead">Can&rsquo;t find your answer? Our team replies on WhatsApp.</p>
            <Link className="btn btn-ghost" href="/contact/">Contact us</Link>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <CtaBand
        title={<>Your pawfamily, <em>sorted.</em></>}
        text="Message the team you need on WhatsApp. A real person replies and confirms everything with you."
        href={bookLink('general')}
        label="Chat on WhatsApp"
        secondary={{ href: '/shopping/', label: 'Visit the shop' }}
      />
      <JsonLd data={faqSchema(FAQ)} />
    </>
  );
}
