import { createFileRoute, Link } from '@tanstack/react-router';
import { featuredLeadership, pageHead, research, stemProgram, ventures } from '@/content/site';
import { narrative } from '@/content/brand';
import { photos, tissueCredit, type PhotoKey } from '@/content/photos';
import { Arrow } from '@/components/site/layout';

export const Route = createFileRoute('/work')({
  head: () => pageHead('Work', 'Research, inventions, ventures, STEM mentorship and leadership by Dev Lochan: biomedical research, SafeStride, early invention and institutional leadership.', '/work'),
  component: Work,
});

type Facts = { label: string; text: string }[];
type Entry = { title: string; period: string; context: string; facts: Facts; photo?: PhotoKey | undefined; caption?: string; link: { to: '/research/$slug' | '/ventures/$slug'; slug: string; label: string } | { to: '/leadership' | '/work/stem-education'; label: string } };
type Group = { label: string; layout: 'flagship' | 'engineering' | 'science' | 'documentary' | 'stem' | 'community'; tone?: string; entries: Entry[] };
const [safestride, indiyouth, ananta] = ventures;
const [regen, invention] = research;

const groups: Group[] = [
  { label: 'Technology & entrepreneurship', layout: 'flagship', tone: 'tone-forest', entries: [{ title: safestride!.title, period: safestride!.period, context: safestride!.context, photo: 'safestride', caption: 'Brand concept visual, not a record of athlete testing or partnerships.', facts: [
    { label: 'The question', text: 'How can longitudinal athlete information support better informed decisions in sports medicine?' },
    { label: 'The approach', text: 'Needs-driven product work at the meeting point of wearable sensing, biomechanics and intelligent software, shaped by how practitioners already work.' },
    { label: 'My contribution', text: 'Founder and CEO: company vision, strategy and product direction.' },
    { label: 'Where it stands', text: 'An early-stage company. The current Athlete Briefing workflow produces source-grounded summaries for practitioner review; predictive uses remain a research direction.' },
  ], link: { to: '/ventures/$slug', slug: safestride!.slug, label: 'Read the case study' } }] },
  { label: 'Engineering & invention', layout: 'engineering', entries: [{ title: invention!.title, period: invention!.period, context: invention!.context, photo: 'ankle', facts: [
    { label: 'The question', text: 'Could a shoe reduce the forces that contribute to foot pain?' },
    { label: 'The approach', text: 'Three years of iteration: magnets placed in the sole to add cushioning, then computer vision pose estimation to customize placement across the arch.' },
    { label: 'Evidence', text: 'Three ISEF abstracts and the official 2021 Grand Awards record: Second Award in Biomedical Engineering.' },
  ], link: { to: '/research/$slug', slug: invention!.slug, label: 'Read the case study' } }] },
  { label: 'Biomedical research', layout: 'science', entries: [{ title: regen!.title, period: regen!.period, context: regen!.context, photo: 'tissue', caption: tissueCredit.caption, facts: [
    { label: 'The question', text: 'Could a designed scaffold, with the right cells and blood supply, help the body regenerate lost tissue?' },
    { label: 'Methods', text: 'PLLA scaffolds, thermally induced phase separation, near-field electrospinning, mesenchymal stem cells, angiogenesis and collagen scaffolds.' },
    { label: 'Evidence', text: 'Co-author of “Ushering in the era of regenerative surgery”, Minerva Surgery, 2024.' },
  ], link: { to: '/research/$slug', slug: regen!.slug, label: 'Read the case study' } }] },
  { label: 'Institutional leadership', layout: 'documentary', tone: 'tone-stone', entries: [{ title: featuredLeadership.title, period: featuredLeadership.period, context: featuredLeadership.organization, photo: 'seal', facts: [
    { label: 'The context', text: 'The first Presidential Internship, connecting the Office of the President with College of Medicine leadership.' },
    { label: 'My role', text: 'Working on academic and clinical collaboration tied to the university’s goal of transforming health through academic and clinical synergy, plus stewardship and philanthropy initiatives.' },
  ], link: { to: '/leadership', label: 'Read about the internship' } }] },
  { label: 'STEM education & mentorship', layout: 'stem', tone: 'tone-dark', entries: [{ title: 'Helping other students build', period: stemProgram.period, context: stemProgram.context, facts: [
    { label: 'Robotics', text: 'FIRST Tech Challenge captain and lead engineer; helped new teams start nationally and internationally.' },
    { label: 'Research', text: 'Founded a Research Mentorship and Collaboration Program for students starting their own projects.' },
    { label: 'Science fairs', text: 'Founded an elementary school science fair; mentored, judged and spoke with Society for Science.' },
  ], link: { to: '/work/stem-education', label: 'Read about this work' } }] },
  { label: 'Community initiatives', layout: 'community', entries: [indiyouth!, ananta!].map(v => ({ title: v.title, period: v.period, context: v.context, facts: [{ label: 'The work', text: v.description }], link: { to: '/ventures/$slug' as const, slug: v.slug, label: 'Read more' } })) },
];

function EntryLink({ e }: { e: Entry }) {
  return 'slug' in e.link ? <Link to={e.link.to} params={{ slug: e.link.slug }} className="text-link">{e.link.label} <Arrow /></Link> : <Link to={e.link.to} className="text-link">{e.link.label} <Arrow /></Link>;
}

function Work() {
  return <>
    <section className="page-intro work-intro"><div className="wrap-wide work-intro-grid">
      <div><p className="eyebrow">Work</p><h1>Ideas, investigated and put into practice.</h1><p className="intro-description">Each project taught a different part of the same process, from recognizing a problem to finding out whether a solution is useful. Some of it was about building; some was about helping others start.</p></div>
      <ol className="narrative-mini">{narrative.map((n, i) => <li key={n.label}><span className="mono-num">0{i + 1}</span>{n.label}</li>)}</ol>
    </div></section>
    <nav className="wrap work-subnav" aria-label="Work sections"><Link to="/research">Research</Link><Link to="/ventures">Ventures</Link><Link to="/leadership">Leadership</Link><Link to="/work/stem-education">STEM mentorship</Link></nav>
    <div className="work-index">{groups.map((g, gi) => <section key={g.label} className={`work-group layout-${g.layout} ${g.tone ?? ''}`} aria-labelledby={`wg-${gi}`}><div className="wrap-wide">
      <h2 id={`wg-${gi}`} className="work-group-label"><span className="mono-num">0{gi + 1}</span> {g.label}</h2>
      <div className="work-entries">{g.entries.map(e => <article key={e.title} className={`work-entry reveal ${e.photo ? 'has-photo' : ''}`}>
        <div className="work-copy"><p className="mono-num">{e.period} · {e.context}</p><h3>{e.title}</h3>
          <dl className="work-facts">{e.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.text}</dd></div>)}</dl><EntryLink e={e} /></div>
        {e.photo && <figure className="work-photo"><img src={photos[e.photo].src} alt="" width={photos[e.photo].width} height={photos[e.photo].height} loading={gi === 0 ? 'eager' : 'lazy'} />{e.caption && <figcaption>{e.caption}</figcaption>}</figure>}
      </article>)}</div>
    </div></section>)}</div>
  </>;
}
