import { createFileRoute, Link } from '@tanstack/react-router';
import { featuredLeadership, pageHead, research, ventures } from '@/content/site';
import { photos, type PhotoKey } from '@/content/photos';
import { PageIntro } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';

export const Route = createFileRoute('/work')({
  head: () => pageHead('Work', 'Research, inventions, ventures and leadership by Dev Lochan: biomedical research, SafeStride, early invention and institutional leadership.', '/work'),
  component: Work,
});

type Entry = { title: string; period: string; context: string; question: string; approach: string; photo?: PhotoKey | undefined; link: { to: '/research/$slug' | '/ventures/$slug'; slug: string } | { to: '/leadership' } };
const [safestride, indiyouth, ananta] = ventures;
const [regen, invention] = research;

const groups: { label: string; entries: Entry[] }[] = [
  { label: 'Technology & entrepreneurship', entries: [{ title: safestride!.title, period: safestride!.period, context: safestride!.context, question: 'How can longitudinal athlete information support better informed decisions in sports medicine?', approach: 'Needs-driven product work at the meeting point of wearable sensing, biomechanics and intelligent software, shaped by how practitioners already work.', photo: 'safestride', link: { to: '/ventures/$slug', slug: safestride!.slug } }] },
  { label: 'Biomedical research', entries: [{ title: regen!.title, period: regen!.period, context: regen!.context, question: 'Could a designed scaffold, with the right cells and blood supply, help the body regenerate lost tissue?', approach: 'Laboratory work with PLLA scaffolds, electrospinning, stem cell interactions and angiogenesis, and co-authorship of a 2024 Minerva Surgery review.', photo: 'tissue', link: { to: '/research/$slug', slug: regen!.slug } }] },
  { label: 'Engineering & invention', entries: [{ title: invention!.title, period: invention!.period, context: invention!.context, question: 'Could a shoe reduce the forces that contribute to foot pain?', approach: 'Three years of iteration combining magnetic levitation with computer vision pose estimation. Second Award in Biomedical Engineering, Regeneron ISEF 2021.', photo: 'ankle', link: { to: '/research/$slug', slug: invention!.slug } }] },
  { label: 'Institutional leadership', entries: [{ title: featuredLeadership.title, period: featuredLeadership.period, context: featuredLeadership.organization, question: 'How do decisions at a university level shape research, education and care?', approach: 'Working across Penn State University and College of Medicine leadership on academic and clinical collaboration.', photo: 'seal', link: { to: '/leadership' } }] },
  { label: 'Community initiatives', entries: [indiyouth!, ananta!].map(v => ({ title: v.title, period: v.period, context: v.context, question: v.subtitle, approach: v.description, link: { to: '/ventures/$slug' as const, slug: v.slug } })) },
];

function EntryLink({ e }: { e: Entry }) {
  return 'slug' in e.link ? <Link to={e.link.to} params={{ slug: e.link.slug }} className="text-link">Read the case study <Arrow /></Link> : <Link to={e.link.to} className="text-link">Read about the internship <Arrow /></Link>;
}

function Work() {
  return <>
    <PageIntro eyebrow="Work" title="Ideas, investigated and put into practice." description="Different projects have taught me different parts of the same process: how to recognize a problem, investigate it and explore what a meaningful solution might look like." />
    <nav className="wrap work-subnav" aria-label="Work sections"><Link to="/research">Research</Link><Link to="/ventures">Ventures</Link><Link to="/leadership">Leadership</Link></nav>
    <div className="wrap work-index">{groups.map((g, gi) => <section key={g.label} className="work-group" aria-labelledby={`wg-${gi}`}>
      <h2 id={`wg-${gi}`} className="work-group-label"><span className="mono-num">0{gi + 1}</span> {g.label}</h2>
      {g.entries.map(e => <article key={e.title} className={`work-entry reveal ${e.photo ? 'has-photo' : ''}`}>
        <div><p className="mono-num">{e.period} · {e.context}</p><h3>{e.title}</h3>
          <dl className="work-facts"><dt>The question</dt><dd>{e.question}</dd><dt>The approach</dt><dd>{e.approach}</dd></dl><EntryLink e={e} /></div>
        {e.photo && <img src={photos[e.photo].src} alt="" width={photos[e.photo].width} height={photos[e.photo].height} loading={gi === 0 ? 'eager' : 'lazy'} />}
      </article>)}
    </section>)}</div>
  </>;
}
