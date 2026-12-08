import { createFileRoute, Link } from '@tanstack/react-router';
import { media, pageHead, type MediaCategory } from '@/content/site';
import { PodcastFeature } from '@/components/site/editorial';
import { ExternalLink } from '@/components/site/layout';
import { photos } from '@/content/photos';

const categories: MediaCategory[] = ['Podcasts & interviews', 'Media coverage', 'Scientific recognition', 'Institutional announcements', 'STEM outreach'];
export const Route = createFileRoute('/media')({
  validateSearch: (s: Record<string, unknown>): { category?: string | undefined } => ({ category: typeof s['category'] === 'string' ? s['category'] : undefined }),
  head: () => pageHead('Media & Speaking', 'Podcast interviews, news coverage, scientific recognition and public speaking by Dev Lochan.', '/media'),
  component: Media,
});

function Media() {
  const { category } = Route.useSearch();
  const active = categories.find(c => c === category);
  const shown = active ? media.filter(m => m.category === active) : media;
  return <>
    <section className="media-hero tone-dark">
      <img src={photos.speaking.src} alt={photos.speaking.alt} width={photos.speaking.width} height={photos.speaking.height} fetchPriority="high" />
      <div className="wrap"><p className="eyebrow">Media & Speaking</p><h1>Media, speaking and recognition</h1><p className="intro-description">Interviews, coverage and talks about my research, invention work and STEM education.</p></div>
    </section>
    <section className="wrap page-section"><div className="split-heading"><p className="eyebrow">Featured interview</p><h2>Drop the STEM Podcast</h2></div><PodcastFeature /></section>
    <section id="archive" className="tone-stone"><div className="wrap archive">
      <div className="split-heading"><p className="eyebrow">Archive</p><h2>All entries</h2></div>
      <div className="filters" role="group" aria-label="Filter by category">
        <Link to="/media" search={{}} hash="archive" resetScroll={false} className={!active ? 'active' : ''} aria-pressed={!active}>All</Link>
        {categories.map(c => <Link key={c} to="/media" search={{ category: c }} hash="archive" resetScroll={false} className={active === c ? 'active' : ''} aria-pressed={active === c}>{c}</Link>)}
      </div>
      <div className="media-list">{shown.map(m => <article key={m.title} className="media-entry reveal"><p className="eyebrow">{m.category}{m.date ? ` · ${m.date}` : ''}</p><div><h3>{m.title}</h3><p className="organization">{m.organization}</p><p>{m.description}</p>{m.url && <ExternalLink href={m.url}>{m.linkLabel ?? 'View source'}</ExternalLink>}</div></article>)}</div>
    </div></section>
  </>;
}
