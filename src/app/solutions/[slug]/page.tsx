import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CtaBand, Faq, PageHero, QuickAnswer, JsonLd, faqSchema } from '@/components/Blocks';
import { breadcrumbSchema, meta } from '@/lib/seo';
import { PROBLEMS, problemBySlug } from '@/lib/solutions';
import { bookLink } from '@/lib/site';

export const dynamicParams = false;
export function generateStaticParams() {
  return PROBLEMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = problemBySlug((await params).slug);
  if (!p) return {};
  return meta({ title: `${p.title}: What to Do in Bangalore | Mylopaws`, description: `${p.short} What to do now, and every Mylopaws service and guide that helps.`.slice(0, 158), path: `/solutions/${p.slug}/` });
}

export default async function ProblemPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = problemBySlug((await params).slug);
  if (!p) notFound();
  return (
    <>
      <PageHero crumbs={[{ href: '/solutions/', label: 'Solutions' }, { label: p.title }]} eyebrow="Pet problem" title={p.title} lead={p.short} />
      <QuickAnswer q={`${p.title}. What should I do?`}>{p.answer}</QuickAnswer>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">What to do now</div>
            <ol>{p.steps.map((s) => <li key={s}>{s}</li>)}</ol>
          </div>
          <div>
            <div className="eyebrow">How Mylopaws can help</div>
            <ul className="ticks">
              {p.links.map((l) => (
                <li key={l.href}><Link href={l.href}><strong>{l.label}</strong></Link><br /><span className="muted">{l.note}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="section alt">
        <div className="wrap">
          <h2>Questions</h2>
          <Faq items={p.faq} />
        </div>
      </section>
      <CtaBand title="Not sure what you need?" text="Message us on WhatsApp and a real person will point you to the right help." href={bookLink('general')} label="Chat on WhatsApp" secondary={{ href: '/solutions/', label: 'All pet problems' }} />
      <JsonLd data={faqSchema(p.faq)} />
      <JsonLd data={breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions/' }, { name: p.title, path: `/solutions/${p.slug}/` }])} />
    </>
  );
}
