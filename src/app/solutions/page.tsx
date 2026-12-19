import Link from 'next/link';
import { PageHero, JsonLd } from '@/components/Blocks';
import { breadcrumbSchema, meta } from '@/lib/seo';
import { PROBLEMS } from '@/lib/solutions';

export const metadata = meta({
  title: 'Pet Problems, Solved: Mylopaws Solutions for Bangalore Pet Parents',
  description: 'Ticks, itching, shedding, travel, boarding, a new puppy or a medicine refill: pick your pet problem and see every Mylopaws solution that helps.',
  path: '/solutions/',
});

export default function SolutionsIndex() {
  return (
    <>
      <PageHero crumbs={[{ label: 'Solutions' }]} eyebrow="Solutions" title={<>What do you need <em>help</em> with?</>} lead="Pick your pet problem. Each page gives you the short answer, what to do now, and the Mylopaws services and guides that help." />
      <section className="section">
        <div className="wrap grid grid-2">
          {PROBLEMS.map((p) => (
            <Link key={p.slug} href={`/solutions/${p.slug}/`} className="card">
              <h2 style={{ fontSize: '1.2rem' }}>{p.title}</h2>
              <p>{p.short}</p>
            </Link>
          ))}
        </div>
      </section>
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions/' }])} />
    </>
  );
}
