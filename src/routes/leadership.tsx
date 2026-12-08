import { createFileRoute, Link } from '@tanstack/react-router';
import { featuredLeadership, leadership, otherLeadership, pageHead } from '@/content/site';
import { LeadershipItem, PageIntro, Photo } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';
export const Route = createFileRoute('/leadership')({ head: () => pageHead('Leadership', 'Dev Lochan’s institutional leadership at Penn State, including the inaugural Presidential Internship, Lion Ambassadors and STEM advocacy.', '/leadership'), component: Leadership });
function Leadership() {
  const f = featuredLeadership;
  return <>
    <PageIntro eyebrow="Leadership" title="Leadership and institutional work" description="Roles at Penn State and in the community where I have worked with university leaders, alumni, students and young scientists." />
    <section className="tone-dark lead-feature"><div className="wrap lead-feature-grid">
      <Photo name="seal" caption={f.photoCaption} className="seal-photo" priority />
      <div><p className="eyebrow">{f.period} · Featured</p><h2>{f.title}</h2><p className="organization">{f.organization}</p>{f.points.map(p => <p key={p}>{p}</p>)}</div>
    </div></section>
    <section className="wrap page-section"><div className="split-heading"><p className="eyebrow">University and community</p><h2>Other leadership roles</h2></div>{leadership.map(l => <LeadershipItem key={l.title} item={l} />)}</section>
    <section className="tone-stone"><div className="wrap other-lead">
      <div><p className="eyebrow">Also</p><h2>Earlier and ongoing involvement</h2></div>
      <ul>{otherLeadership.map(o => <li key={o}>{o}</li>)}</ul>
    </div></section>
    <div className="wrap page-end"><Link to="/ventures" className="text-link">IndiYouth and ANANTA <Arrow /></Link><Link to="/cv" className="text-link">Full CV <Arrow /></Link></div>
  </>;
}
