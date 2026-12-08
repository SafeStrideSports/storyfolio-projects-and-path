import { createFileRoute, Link } from '@tanstack/react-router';
import { interests, publications, research, pageHead, type PublicationType } from '@/content/site';
import { PageIntro, ProjectCard, PublicationItem, ThesisFeature } from '@/components/site/editorial';

const types: PublicationType[] = ['Journal article', 'Honors thesis', 'Science fair research'];
export const Route = createFileRoute('/research/')({
  validateSearch: (s: Record<string, unknown>): { type?: string | undefined } => ({ type: typeof s['type'] === 'string' ? s['type'] : undefined }),
  head: () => pageHead('Research', 'Regenerative medicine research, publications, an honors thesis and early biomedical invention work by Dev Lochan.', '/research'),
  component: Research,
});

function Research() {
  const { type } = Route.useSearch();
  const active = types.find(t => t === type);
  const shown = active ? publications.filter(p => p.type === active) : publications;
  return <>
    <PageIntro eyebrow="Research" title="Research and academic work" description="Laboratory research in regenerative medicine, an invention project that ran across three years of science fairs, and the interests I am pursuing in medical school. Completed work and interests are labelled separately." />
    <section className="wrap page-section"><div className="split-heading"><p className="eyebrow">Projects</p><h2>Research projects</h2></div><div className="project-grid">{research.map(p => <ProjectCard project={p} key={p.slug} />)}</div></section>
    <section id="thesis" className="wrap thesis-section"><ThesisFeature /></section>
    <section id="publications" className="tone-stone pubs-section"><div className="wrap">
      <div className="split-heading"><p className="eyebrow">Publications and academic work</p><h2>Publications & Academic Work</h2></div>
      <div className="filters" role="group" aria-label="Filter by type">
        <Link to="/research" search={{}} hash="publications" resetScroll={false} className={!active ? 'active' : ''} aria-pressed={!active}>All</Link>
        {types.map(t => <Link key={t} to="/research" search={{ type: t }} hash="publications" resetScroll={false} className={active === t ? 'active' : ''} aria-pressed={active === t}>{t}</Link>)}
      </div>
      <div className="pub-list">{shown.map(p => <PublicationItem key={p.title} pub={p} />)}</div>
      <p className="note">Science fair abstracts are student research and are not peer-reviewed journal publications.</p>
    </div></section>
    <section className="wrap interests-section"><div className="split-heading"><p className="eyebrow">Interests</p><h2>Where my research is heading</h2></div>
      <ul className="interest-list">{interests.map(i => <li key={i.name}><span>{i.name}</span><span className="interest-status">{i.status}</span></li>)}</ul>
    </section>
  </>;
}
