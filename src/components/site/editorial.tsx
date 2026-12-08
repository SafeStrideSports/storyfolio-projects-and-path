import { Link } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import type { Project, Publication, Leadership } from '@/content/site';
import { podcast, publications, publicMetrics } from '@/content/site';
import { Arrow, ExternalLink } from './layout';
import { photos, tissueCredit, type PhotoKey } from '@/content/photos';
import { LightboxImage } from './brand';

export function PageIntro({ eyebrow, title, description, tone = 'light' }: { eyebrow: string; title: ReactNode; description?: string; tone?: 'light' | 'dark' }) {
  return <div className={`page-intro tone-${tone}`}><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1>{description && <p className="intro-description">{description}</p>}</div></div>;
}

export function Photo({ name, caption, priority = false, className = '' }: { name: PhotoKey; caption?: string | undefined; priority?: boolean; className?: string }) {
  const p = photos[name];
  return <figure className={`photo ${className}`}><img src={p.src} alt={p.alt} width={p.width} height={p.height} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" />{caption && <figcaption>{caption}</figcaption>}</figure>;
}

function projectPath(project: Project) { return project.tier === 'research' ? '/research/$slug' as const : '/ventures/$slug' as const; }

export function ProjectCard({ project }: { project: Project }) {
  return <article className={`project-card reveal ${project.photo ? 'has-photo' : 'type-only'}`}>
    <Link to={projectPath(project)} params={{ slug: project.slug }} className="project-media" tabIndex={-1} aria-hidden="true">
      {project.photo ? <img src={photos[project.photo].src} alt="" width={photos[project.photo].width} height={photos[project.photo].height} loading="lazy" /> : <span className="project-type"><span>{project.period}</span>{project.title}</span>}
    </Link>
    <div className="project-copy"><p className="eyebrow">{project.category} · {project.period}</p><h3><Link to={projectPath(project)} params={{ slug: project.slug }}>{project.title} <Arrow /></Link></h3><p>{project.description}</p></div>
  </article>;
}

export function ProjectDetail({ project }: { project: Project }) {
  const back = project.tier === 'research' ? { to: '/research' as const, label: 'All research' } : project.tier === 'program' ? { to: '/work' as const, label: 'All work' } : { to: '/ventures' as const, label: 'All ventures' };
  const metrics = project.tier === 'program' ? publicMetrics() : [];
  return <article className={`detail-page detail-${project.slug}`}>
    <div className={`detail-hero ${project.tier === 'flagship' ? 'tone-forest' : project.tier === 'program' ? 'tone-dark' : 'tone-light'}`}><div className="wrap">
      <Link to={back.to} className="back-link">← {back.label}</Link>
      <p className="eyebrow">{project.category} · {project.period}</p><h1>{project.title}</h1><p className="intro-description">{project.subtitle}</p>
    </div></div>
    <div className="wrap detail-body">
      <aside><dl><dt>Role and context</dt><dd>{project.context}</dd><dt>Period</dt><dd>{project.period}</dd><dt>Focus</dt><dd><ul>{project.areas.map(a => <li key={a}>{a}</li>)}</ul></dd></dl>{project.links && <div className="detail-links">{project.links.map(l => <ExternalLink key={l.url} href={l.url}>{l.label}</ExternalLink>)}</div>}</aside>
      <div className="detail-sections">
        {project.photo === 'ankle' ? <div className="detail-photo detail-photo-ankle"><LightboxImage name="ankle" caption={project.photoCaption} /></div> : project.photo && <Photo name={project.photo} caption={project.photoCaption} className={`detail-photo detail-photo-${project.photo}`} priority />}{project.photo === 'tissue' && <ExternalLink href={tissueCredit.url}>Image source & rights</ExternalLink>}
        {project.sections.map((s, i) => <section key={s.heading} className="reveal"><p className="mono-num sec-num">§ 0{i + 1}</p><h2>{s.heading}</h2>{s.body.map(b => <p key={b}>{b}</p>)}</section>)}
        {project.tier === 'program' && (metrics.length > 0 ? <ul className="metric-row">{metrics.map(m => <li key={m.label}><strong>{m.value}</strong><span>{m.label}</span></li>)}</ul> : <p className="label-note metric-note">Participation figures from these programs are being confirmed and will be added once verified.</p>)}
      </div>
    </div>
    <div className="wrap page-end"><Link to={back.to} className="text-link">{back.label} <Arrow /></Link><Link to="/contact" className="text-link">Get in touch <Arrow /></Link></div>
  </article>;
}

export function Authors({ authors }: { authors: string[] }) {
  return <p className="authors">{authors.map((a, i) => <span key={a}>{a === 'Lochan D' ? <strong>{a}</strong> : a}{i < authors.length - 1 ? ', ' : ''}</span>)}</p>;
}

export function PublicationItem({ pub, compact = false }: { pub: Publication; compact?: boolean }) {
  return <article className="publication reveal">
    <div className="pub-meta"><span className="pub-type">{pub.type}</span>{pub.year && <span>{pub.year}</span>}</div>
    <div><h3>{pub.title}</h3>{!compact && pub.authors && <Authors authors={pub.authors} />}<p className="pub-venue">{compact ? `Lochan D, co-author · ${pub.venue} · ${pub.year ?? ""}` : pub.venue}</p><p className="pub-summary">{pub.summary}</p>
      <div className="pub-links"><ExternalLink href={pub.url}>{pub.type === 'Journal article' ? 'PubMed' : 'Official source'}</ExternalLink>{!compact && pub.doi && <ExternalLink href={`https://doi.org/${pub.doi}`}>DOI {pub.doi}</ExternalLink>}</div></div>
  </article>;
}

export function LeadershipItem({ item }: { item: Leadership }) {
  return <article className="lead-item reveal"><p className="eyebrow">{item.period}</p><div><h3>{item.title}</h3><p className="organization">{item.organization}</p>{item.points.map(p => <p key={p}>{p}</p>)}</div></article>;
}

export function PodcastFeature({ compact = false }: { compact?: boolean }) {
  const [playing, setPlaying] = useState(false);
  return <div className={`podcast ${compact ? 'podcast-compact' : ''}`}>
    <div className="video-frame">
      {playing ? <iframe src={`https://www.youtube-nocookie.com/embed/${podcast.youtubeId}?autoplay=1&rel=0`} title={`${podcast.show}, ${podcast.episode}`} allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        : <button type="button" className="video-poster" onClick={() => setPlaying(true)} aria-label={`Play ${podcast.show}, ${podcast.episode}`}><img src={`https://i.ytimg.com/vi/${podcast.youtubeId}/hqdefault.jpg`} alt="" width={480} height={360} loading="lazy" /><span className="play-mark" aria-hidden="true">▶</span></button>}
    </div>
    <div className="podcast-copy"><p className="eyebrow">{podcast.show} · {podcast.episode}</p><h3>{podcast.title}</h3><p>{podcast.description}</p><div className="pub-links"><ExternalLink href={`https://www.youtube.com/watch?v=${podcast.youtubeId}`}>YouTube</ExternalLink><ExternalLink href={podcast.podcastUrl}>Podcast listing</ExternalLink></div></div>
  </div>;
}

export function ThesisFeature() {
  const thesis = publications.find(p => p.type === 'Honors thesis');
  if (!thesis) return null;
  return <article className="thesis-feature reveal"><div><p className="eyebrow">Schreyer Honors Thesis · Premedicine</p><p className="thesis-author">Dev Lochan · Penn State</p></div><div><h3>{thesis.title}</h3><p>{thesis.summary}</p><ExternalLink href={thesis.url}>Read the thesis at Penn State</ExternalLink></div></article>;
}
