import { createFileRoute, notFound } from '@tanstack/react-router';
import { articles, pageHead, writingEnabled } from '@/content/site';
import { PageIntro } from '@/components/site/editorial';
export const Route = createFileRoute('/writing')({
  // Hidden until approved articles exist in src/content/site.ts.
  beforeLoad: () => { if (!writingEnabled) throw notFound(); },
  head: () => pageHead('Writing', 'Articles and perspectives by Dev Lochan on medicine, research and health technology.', '/writing'),
  component: Writing,
});
function Writing() {
  return <><PageIntro eyebrow="Writing" title="Writing" description="Articles and shorter perspectives on medicine, research and health technology." />
    <div className="wrap article-list">{articles.map(a => <article key={a.slug} className="media-entry"><p className="eyebrow">{a.topic} · {a.date} · {a.readingMinutes} min read</p><div><h3>{a.title}</h3><p>{a.description}</p></div></article>)}</div></>;
}
