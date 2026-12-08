import { createFileRoute, Link } from '@tanstack/react-router';
import { brand, convictions } from '@/content/brand';
import { pageHead, publications } from '@/content/site';
import { BuilderProcess, PhilosophyDiagram, Principles } from '@/components/site/brand';
import { Arrow, ExternalLink } from '@/components/site/layout';

export const Route = createFileRoute('/philosophy')({
  head: () => pageHead('Philosophy', 'Medicine needs builders: Dev Lochan on bringing engineering thinking into medicine and making responsible healthcare innovation more accessible.', '/philosophy'),
  component: Philosophy,
});

const humanCentered = [
  { heading: 'Measurement and lived experience', body: 'Engineering values what can be measured. Medicine reminds us that a number is only part of what a patient is living with. A useful solution has to respect both.' },
  { heading: 'Rigor and empathy', body: 'Scientific rigor and empathy are not competing values. Careful evidence protects patients, and attention to people decides which questions are worth asking.' },
  { heading: 'Feasibility and clinical relevance', body: 'Something can be technically possible without being clinically useful. Clinical relevance, safety and fit with real workflows decide whether an idea matters.' },
  { heading: 'Uncertainty and the limits of technology', body: 'Good problem-solving names what is not yet known. Technology-first thinking tends to hide that uncertainty instead of investigating it.' },
  { heading: 'The people doing the work', body: 'Innovation should not become another source of pressure on students and clinicians. Their well-being is part of the system that needs care.' },
];

const grounding = [
  { label: 'Think like an inventor', body: 'Three years of footwear research, where each version answered a question the previous one raised.', link: { to: '/research/$slug', slug: 'early-inventions' } as const, linkLabel: 'Early biomedical inventions' },
  { label: 'Test assumptions', body: 'Laboratory work on tissue scaffolds, where careful experiments decide which ideas survive.', link: { to: '/research/$slug', slug: 'regenerative-medicine' } as const, linkLabel: 'Research and experimentation' },
  { label: 'Create for people', body: 'SafeStride starts from how athletic trainers, physicians and coaches already work.', link: { to: '/ventures/$slug', slug: 'safestride' } as const, linkLabel: 'SafeStride' },
  { label: 'Build across disciplines', body: 'The Presidential Internship showed how decisions are made across a university and a medical school.', link: { to: '/leadership' } as const, linkLabel: 'Institutional collaboration' },
  { label: 'Make building accessible', body: 'Robotics teams, research mentorship and a science fair, created so more students could take part.', link: { to: '/work/stem-education' } as const, linkLabel: 'STEM education & mentorship' },
];

function Philosophy() {
  const thesis = publications.find(p => p.type === 'Honors thesis');
  return <>
    <section className="philo-hero tone-dark"><div className="wrap philo-hero-grid">
      <div><p className="eyebrow">{brand.signature.replace('.', '')}</p><h1>{brand.perspective}</h1></div>
      <div className="philo-intro"><p className="lead-serif">I entered medical school after spending years building things.</p>
        <p>My early experiences with robotics, biomedical invention and scientific research gave me an appreciation for the process of turning a question into something that can be tested. Entrepreneurship later introduced me to a different challenge: understanding whether an idea is actually useful to the people it is intended to serve.</p>
        <p>I also spent years helping other students begin: starting robotics teams, a research mentorship program and an elementary school science fair. Those experiences continue to shape the way I approach medicine. They have made me interested in how more people in healthcare can develop the confidence, skills and relationships to participate in creating solutions.</p></div>
    </div></section>

    <section className="wrap page-section define-builder"><p className="mono-num">§ 01 · Definition</p>
      <div className="define-grid"><h2>What a builder means here</h2><div>
        <p className="lead-serif">A builder is someone who recognizes a meaningful problem and participates in understanding, developing or improving a possible solution.</p>
        <p>That may involve research, engineering, clinical quality improvement, education, entrepreneurship, institutional collaboration or redesigning an existing process.</p>
        <p>A builder does not have to be a founder, programmer or professional engineer.</p></div></div>
    </section>

    <section className="tone-stone page-section"><div className="wrap">
      <div className="split-heading"><p className="mono-num">§ 02 · Principles</p><h2>Three recurring principles</h2></div>
      <div className="philo-split"><PhilosophyDiagram /><Principles /></div>
    </div></section>

    <section className="wrap page-section"><div className="split-heading"><p className="mono-num">§ 03 · Convictions</p><h2>Five convictions</h2></div>
      <ol className="convictions">{convictions.map((c, i) => <li key={c.title} className="reveal"><span className="conv-num">{i + 1}</span><div><h3>{c.title}</h3><p>{c.body}</p></div></li>)}</ol>
    </section>

    <section className="tone-forest page-section"><div className="wrap">
      <div className="split-heading"><p className="mono-num">§ 04 · Human-centered engineering</p><h2>Engineering thinking, in service of people</h2></div>
      <div className="human-grid">{humanCentered.map(h => <article key={h.heading} className="reveal"><h3>{h.heading}</h3><p>{h.body}</p></article>)}</div>
      {thesis && <aside className="thesis-aside"><p className="eyebrow">Related academic work</p><p>My Schreyer Honors thesis examined physician burnout through the ethics of care. It reflects my interest in the human and institutional sides of medicine; it is not a study of engineering thinking.</p><ExternalLink href={thesis.url}>{thesis.title}</ExternalLink></aside>}
    </div></section>

    <section className="wrap page-section"><div className="split-heading"><p className="mono-num">§ 05 · Process</p><h2>An illustrative builder process</h2></div><BuilderProcess /></section>

    <section className="tone-stone page-section"><div className="wrap">
      <div className="split-heading"><p className="mono-num">§ 06 · In practice</p><h2>Where these ideas come from</h2></div>
      <ul className="grounding">{grounding.map(g => <li key={g.label} className="reveal"><p className="mono-num">{g.label}</p><p>{g.body}</p>{'slug' in g.link ? <Link to={g.link.to} params={{ slug: g.link.slug }} className="text-link">{g.linkLabel} <Arrow /></Link> : <Link to={g.link.to} className="text-link">{g.linkLabel} <Arrow /></Link>}</li>)}</ul>
    </div></section>

    <section className="tone-dark page-section philo-close"><div className="wrap">
      <p className="lead-serif">I am still learning what it takes to translate ideas into meaningful healthcare solutions. My goal is to explore these questions through my own research and entrepreneurial work while encouraging more opportunities for interdisciplinary collaboration and responsible innovation in medicine.</p>
      <div className="hero-links"><Link to="/work" className="button-light">Selected work <Arrow /></Link><Link to="/research" className="text-link on-dark">Academic research <Arrow /></Link><Link to="/speaking" className="text-link on-dark">Conversations <Arrow /></Link></div>
    </div></section>
  </>;
}
