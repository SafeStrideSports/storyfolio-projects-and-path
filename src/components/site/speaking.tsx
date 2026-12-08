import { Link } from '@tanstack/react-router';
import { media, type MediaCategory } from '@/content/site';
import { photos } from '@/content/photos';
import { PodcastFeature } from './editorial';
import { BioBlock, TopicShowcase } from './brand';
import { Arrow, ExternalLink } from './layout';

export const mediaCategories: MediaCategory[] = ['Podcasts & interviews', 'Media coverage', 'Scientific recognition', 'Institutional announcements', 'STEM outreach'];
const resourcePhotos = ['medical', 'hero', 'bw', 'speaking'] as const;

/** Shared Speaking & Media page, rendered at /speaking and at the original /media address. */
export function SpeakingPage({ active, path }: { active?: MediaCategory | undefined; path: '/speaking' | '/media' }) {
  const shown = active ? media.filter(m => m.category === active) : media;
  return <>
    <section className="media-hero tone-dark">
      <div className="media-hero-photo photo-reveal"><img src={photos.speaking.src} alt={photos.speaking.alt} width={photos.speaking.width} height={photos.speaking.height} fetchPriority="high" /><span className="mono-num media-fig" aria-hidden="true">FIG. — Speaking to students</span></div>
      <div className="wrap-wide media-hero-copy"><p className="eyebrow hero-in hero-in-1">Speaking & Media</p><h1 className="hero-in hero-in-2">Conversations across medicine, engineering and innovation.</h1><p className="intro-description hero-in hero-in-3">I’m interested in what medicine can learn from engineering thinking, how innovation can become more accessible during training and what it takes to turn an idea into something useful in healthcare.</p>
        <div className="hero-links hero-in hero-in-4"><Link to="/contact" className="button-light">Discuss a speaking opportunity <Arrow /></Link><a href="#topics" className="text-link on-dark">Proposed topics <Arrow /></a></div></div>
    </section>
    <section id="topics" className="wrap-wide page-section"><div className="split-heading"><p className="eyebrow">Speaking & discussion topics</p><h2>Topics I would like to explore with an audience</h2></div>
      <p className="label-note">These are proposed topics I am available to discuss or developing, not descriptions of previously delivered keynotes.</p>
      <TopicShowcase />
    </section>
    <section className="tone-stone page-section"><div className="wrap"><div className="split-heading"><p className="eyebrow">Past appearances</p><h2>Featured interview</h2></div><PodcastFeature /></div></section>
    <section id="archive" className="tone-stone"><div className="wrap archive">
      <div className="split-heading"><p className="eyebrow">Archive</p><h2>Media and recognition</h2></div>
      <div className="filters" role="group" aria-label="Filter by category">
        <Link to={path} search={{}} hash="archive" resetScroll={false} className={!active ? 'active' : ''} aria-pressed={!active}>All</Link>
        {mediaCategories.map(c => <Link key={c} to={path} search={{ category: c }} hash="archive" resetScroll={false} className={active === c ? 'active' : ''} aria-pressed={active === c}>{c}</Link>)}
      </div>
      <div className="media-list">{shown.map(m => <article key={m.title} className="media-entry reveal"><p className="eyebrow">{m.category}{m.date ? ` · ${m.date}` : ''}</p><div><h3>{m.title}</h3><p className="organization">{m.organization}</p><p>{m.description}</p>{m.url && <ExternalLink href={m.url}>{m.linkLabel ?? 'View source'}</ExternalLink>}</div></article>)}</div>
    </div></section>
    <section id="resources" className="wrap page-section"><div className="split-heading"><p className="eyebrow">Media resources</p><h2>Biographies and photographs</h2></div>
      <BioBlock />
      <ul className="resource-photos">{resourcePhotos.map(k => <li key={k}><img src={photos[k].src} alt={photos[k].alt} width={photos[k].width} height={photos[k].height} decoding="async" /><a className="text-link" href={photos[k].src} download>Download photograph <Arrow /></a></li>)}</ul>
      <p className="note">Photographs are provided for coverage of Dev Lochan’s work. For other uses, or for a speaking or interview request, please <Link to="/contact" className="text-link">get in touch</Link>.</p>
    </section>
  </>;
}
