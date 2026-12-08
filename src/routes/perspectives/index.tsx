import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { perspectivesEnabled, publishedArticles, readingMinutes } from '@/content/articles';
import { pageHead } from '@/content/site';
import { PageIntro } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';

export const Route = createFileRoute('/perspectives/')({
  // Hidden until an approved article is published in src/content/articles.ts.
  beforeLoad: () => { if (!perspectivesEnabled) throw notFound(); },
  head: () => pageHead('Perspectives', 'Essays and reflections by Dev Lochan on the builder mindset in medicine.', '/perspectives'),
  component: Perspectives,
});

function Perspectives() {
  return <><PageIntro eyebrow="Ideas & perspectives" title="The builder mindset." description="Essays and reflections on engineering thinking, medical innovation and responsible healthcare technology." />
    <div className="wrap article-list">{publishedArticles.map(a => <article key={a.slug} className="media-entry"><p className="eyebrow">{a.topics[0]} · {readingMinutes(a)} min read</p><div><h3><Link to="/perspectives/$slug" params={{ slug: a.slug }}>{a.title} <Arrow /></Link></h3><p>{a.subtitle}</p></div></article>)}</div></>;
}
