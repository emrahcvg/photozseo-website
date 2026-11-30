import { readFileSync } from 'node:fs';
import { getCollection } from 'astro:content';

const SITE = 'https://photozseo.com';

export async function GET() {
  const summary = readFileSync('public/llms.txt', 'utf-8').trimEnd();
  const posts = (await getCollection('blog')).sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  const articles = posts.map((p) => {
    const d = p.data;
    const lines = [
      `### ${d.title}`,
      '',
      `URL: ${SITE}/blog/${p.id}`,
      `Published: ${d.pubDate.toISOString().slice(0, 10)}`,
      d.tags.length ? `Tags: ${d.tags.join(', ')}` : '',
      '',
      d.description,
      '',
    ];
    if (d.tldr?.length) lines.push('Key points:', ...d.tldr.map((t) => `- ${t}`), '');
    lines.push((p.body ?? '').trim(), '');
    if (d.faqs?.length) {
      lines.push('FAQ:', '');
      for (const f of d.faqs) lines.push(`Q: ${f.q}`, `A: ${f.a}`, '');
    }
    return lines.filter((l, i, a) => !(l === '' && a[i - 1] === '')).join('\n');
  });

  const body = [
    summary,
    '',
    '## Full guides (English)',
    '',
    'The complete text of every English blog guide follows. Other languages are machine translations of these.',
    '',
    articles.join('\n\n---\n\n'),
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
