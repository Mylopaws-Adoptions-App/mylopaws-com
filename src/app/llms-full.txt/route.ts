import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { GET as llms } from '../llms.txt/route';
import { SITE } from '@/lib/site';
import { THERAPIES } from '@/lib/therapies';
import { TRAVEL } from '@/lib/travel';
import { allPosts } from '@/lib/posts';

export const dynamic = 'force-static';

/** llms-full.txt: the llms.txt map plus the full text of every service and Pawprints guide, for AI answer engines. */
export async function GET() {
  const head = await llms().text();
  const dir = path.join(process.cwd(), 'content', 'posts');
  const u = (p: string) => `${SITE.url}${p}`;
  const parts: string[] = [head, '', '# Full text', ''];

  parts.push('## Mylopaws Travel services', '');
  for (const t of TRAVEL) parts.push(`### ${t.name}`, `URL: ${u(`/${t.slug}/`)}`, '', t.intro, '', ...t.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`), '');

  parts.push('## Mylopaws Dermacare therapies', '');
  for (const t of THERAPIES) parts.push(`### ${t.name}`, `URL: ${u(`/${t.slug}/`)}`, '', t.intro, '');

  parts.push('## Pawprints guides', '');
  for (const p of allPosts()) {
    const file = path.join(dir, `${p.slug}.md`);
    if (!fs.existsSync(file)) continue;
    const { content } = matter(fs.readFileSync(file, 'utf8'));
    const by = p.reviewedBy ? ` Reviewed by ${p.reviewedBy}${p.reviewedOn ? ` on ${p.reviewedOn}` : ''}.` : '';
    parts.push(`### ${p.title}`, `URL: ${u(`/${p.slug}/`)}`, `Updated: ${p.updated ?? p.date}. Written by the Mylopaws team.${by}`, '', content.trim(), '');
  }
  return new Response(parts.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
