import { Link } from '@tanstack/react-router';
import type { ReactNode } from 'react';
import type { Project } from '@/content/site';
import { Arrow } from './layout';

export function PageIntro({ eyebrow, title, description }: { eyebrow: string; title: ReactNode; description: string }) {
  return <div className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="intro-description">{description}</p></div>;
}

export function Portrait({ compact = false }: { compact?: boolean }) {
  return <figure className={`portrait ${compact ? 'portrait-compact' : ''}`}><div className="portrait-reserved" role="img" aria-label="Reserved space for a personal photograph of Dev Lochan"><span className="portrait-corner">A PERSONAL PERSPECTIVE</span><span className="portrait-monogram">DL<span>.</span></span><span className="portrait-note">PERSONAL PHOTOGRAPH<br />TO BE ADDED</span><span className="portrait-number">01 / DEV LOCHAN</span></div><figcaption><span>Dev Lochan</span><span>Medical student · Researcher · Founder</span></figcaption></figure>;
}

export function ProjectVisual({ project }: { project: Project }) {
  return <div className={`project-visual visual-${project.visual}`} aria-hidden="true">
    <span className="visual-top">{project.visual === 'stride' ? 'SPORTS MEDICINE × TECHNOLOGY' : project.visual === 'scaffold' ? 'PENN STATE · REGENERATIVE MEDICINE' : project.visual === 'invention' ? 'CURIOSITY, PUT INTO PRACTICE' : project.category.toUpperCase()}</span>
    {project.visual === 'stride' ? <div className="stride-mark">SafeStride<span>Athlete history. In context.</span></div> : project.visual === 'scaffold' ? <div className="scaffold-type">The science<br />of <em>repair.</em></div> : project.visual === 'invention' ? <div className="invention-type">An idea.<br />A step <em>forward.</em></div> : <div className="project-wordmark">{project.title}</div>}
    <span className="visual-bottom">{project.visual === 'scaffold' ? 'TISSUE ENGINEERING / TRANSLATIONAL SCIENCE' : project.visual === 'stride' ? 'SAFESTRIDE SPORTS' : project.context}</span>
  </div>;
}

export function ProjectCard({ project, kind }: { project: Project; kind: 'research' | 'ventures' }) {
  return <article className="project-card"><Link to={kind === 'research' ? '/research/$slug' : '/ventures/$slug'} params={{ slug: project.slug }} className="project-image-link" aria-label={`Explore ${project.title}`}><ProjectVisual project={project} /></Link><div className="project-card-copy"><p className="eyebrow">{project.category}</p><Link to={kind === 'research' ? '/research/$slug' : '/ventures/$slug'} params={{ slug: project.slug }} className="project-title"><h3>{project.title}</h3><Arrow /></Link><p>{project.description}</p></div></article>;
}

export function Experience({ title, organization, description, period }: { title: string; organization: string; description: string; period: string }) {
  return <article className="experience"><p className="eyebrow">{period}</p><div><h3>{title}</h3><p className="organization">{organization}</p><p>{description}</p></div></article>;
}

export function ProjectDetail({ project, kind }: { project: Project; kind: 'research' | 'ventures' }) {
  return <div className="wrap detail-page"><Link to={kind === 'research' ? '/research' : '/ventures'} className="back-link">← All {kind}</Link><PageIntro eyebrow={project.category} title={project.title} description={project.subtitle} /><ProjectVisual project={project} /><div className="detail-body"><aside><p className="eyebrow">Context</p><p>{project.context}</p><p className="eyebrow areas-heading">Areas of focus</p><ul>{project.areas.map(area => <li key={area}>{area}</li>)}</ul></aside><div className="prose">{project.paragraphs.map(p => <p key={p}>{p}</p>)}{project.link && <a className="text-link" href={project.link.url} target="_blank" rel="noreferrer">{project.link.label} <Arrow /></a>}</div></div><div className="page-end"><Link to={kind === 'research' ? '/research' : '/ventures'} className="text-link">Explore more {kind} <Arrow /></Link><Link to="/contact" className="text-link">Start a conversation <Arrow /></Link></div></div>;
}
