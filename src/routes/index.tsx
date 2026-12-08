import { createFileRoute, Link } from '@tanstack/react-router';
import { currentRoles, featuredLeadership, pageHead, profile, publications, recognition, research, ventures } from '@/content/site';
import { brand, philosophyIntro } from '@/content/brand';
import { perspectivesEnabled, publishedArticles } from '@/content/articles';
import { Photo, PodcastFeature, PublicationItem, ThesisFeature } from '@/components/site/editorial';
import { JourneyTimeline, PhilosophyDiagram, Principles, TopicList } from '@/components/site/brand';
import { Arrow, ExternalLink } from '@/components/site/layout';
import { photos, tissueCredit } from '@/content/photos';

export const Route = createFileRoute('/')({
  head: () => ({ ...pageHead('Home', profile.introduction, '/'), scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.url, sameAs: [profile.linkedin], jobTitle: 'Medical student, inventor and founder', description: profile.introduction, alumniOf: 'The Pennsylvania State University', affiliation: 'Penn State College of Medicine', knowsAbout: ['Engineering thinking in medicine', 'Biomedical invention', 'Regenerative medicine', 'Healthcare entrepreneurship', 'Translational research'] }) }] }),
  component: Home,
});

const homeTopics = ['Medicine Needs Builders', 'Innovation Starts in Training', 'The Prototype Is Not the Solution'];

function Home() {
  const safestride = ventures[0]!;
  const [regen, invention] = research;
  const milestones = recognition.filter(r => !r.title.startsWith('Co-author'));
  const essay = publishedArticles.find(a => a.slug === 'medicine-needs-builders');
  return <>
    <section className="home-hero tone-dark">
      <div className="hero-lines" aria-hidden="true"><span className="hl-h" /><span className="hl-v" /></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in hero-in-1">{brand.label}</p>
          <p className="hero-name hero-in hero-in-2">Dev Lochan</p>
          <h1 className="hero-signature hero-in hero-in-2">Medicine needs <span>builders.</span></h1>
          <p className="hero-description hero-in hero-in-3">{brand.heroCopy}</p>
          <div className="hero-links hero-in hero-in-4"><Link to="/philosophy" className="button-primary">Explore the philosophy <Arrow /></Link><a className="button-ghost" href="#work">Explore my work</a><Link to="/cv" className="text-link">View CV <Arrow /></Link></div>
        </div>
        <div className="hero-portrait hero-in-photo"><img src={photos.hero.src} alt={photos.hero.alt} width={photos.hero.width} height={photos.hero.height} fetchPriority="high" /></div>
      </div>
      <div className="wrap roles" aria-label="Current roles">{currentRoles.map(r => <div key={r.title}><p className="role-title">{r.title}</p>{r.href ? <ExternalLink href={r.href} className="role-org">{r.org}</ExternalLink> : <p className="role-org">{r.org}</p>}<p className="role-note">{r.note}</p></div>)}</div>
    </section>

    <section id="philosophy" className="home-philosophy grid-paper" aria-labelledby="philo-title"><div className="wrap philo-home-grid">
      <div>
        <p className="eyebrow">The idea behind my work</p>
        <h2 id="philo-title">What if we brought the mindset of an inventor into medicine?</h2>
        {philosophyIntro.map(p => <p key={p} className="philo-body">{p}</p>)}
        <Principles />
        <Link to="/philosophy" className="text-link">Read the philosophy <Arrow /></Link>
      </div>
      <PhilosophyDiagram />
    </div></section>

    <section id="work" className="practice-intro wrap" aria-labelledby="practice-title">
      <div className="split-heading"><p className="mono-num">§ Selected work</p><h2 id="practice-title">The philosophy in practice.</h2><Link to="/work" className="text-link">All work <Arrow /></Link></div>
      <p className="section-lede">Different projects have taught me different parts of the same process: how to recognize a problem, investigate it and explore what a meaningful solution might look like.</p>
    </section>
    <section className="flagship tone-forest">
      <div className="wrap flagship-grid">
        <Photo name="safestride" caption="Brand concept visual. Not a record of athlete testing or team partnerships." className="flagship-photo" />
        <div className="flagship-copy reveal"><p className="eyebrow">Entrepreneurship & sports technology · Founder & CEO · Since 2024</p><h2>SafeStride</h2><p className="lead">An exploration of how wearable sensing, intelligent technologies and longitudinal athlete information can address needs in sports medicine.</p><p>The work begins with the needs of athletic trainers, physicians and coaches, draws on biomechanics, software and sports medicine, and keeps returning to the hardest part: making a technology fit practical use.</p><div className="hero-links"><Link to="/ventures/$slug" params={{ slug: 'safestride' }} className="button-light">Read about SafeStride <Arrow /></Link><ExternalLink href={profile.safestride} className="text-link on-dark">safestridesports.com</ExternalLink></div></div>
      </div>
    </section>
    <section className="wrap featured" aria-label="More selected work">
      <div className="featured-grid">
        <article className="feature-photo feature-ankle reveal"><Link to="/research/$slug" params={{ slug: invention!.slug }} className="photo-link"><img src={photos.ankle.src} alt="" width={photos.ankle.width} height={photos.ankle.height} loading="lazy" /></Link><p className="eyebrow">Engineering, biomechanics & computer vision · {invention!.period}</p><h3><Link to="/research/$slug" params={{ slug: invention!.slug }}>Early biomedical inventions <Arrow /></Link></h3><p>Three years of science fair research combining magnetic levitation and computer vision taught me to treat each prototype as a question. Second Award in Biomedical Engineering, Regeneron ISEF 2021.</p></article>
        <article className="feature-text reveal"><Photo name="tissue" caption={tissueCredit.caption} /><ExternalLink href={tissueCredit.url}>Image source & rights</ExternalLink><p className="eyebrow">Regenerative medicine & translational science · {regen!.period}</p><h3><Link to="/research/$slug" params={{ slug: regen!.slug }}>Biomedical research <Arrow /></Link></h3><p>Laboratory work in the Brown and Ravnic laboratories showed me how research tests assumptions and evaluates possible solutions, from scaffold fabrication to a 2024 review in Minerva Surgery.</p><ul className="tag-list">{regen!.areas.slice(0, 4).map(a => <li key={a}>{a}</li>)}</ul></article>
        <article className="feature-photo reveal"><Link to="/leadership" className="photo-link"><img src={photos.seal.src} alt="" width={photos.seal.width} height={photos.seal.height} loading="lazy" /></Link><p className="eyebrow">Institutional leadership · 2024</p><h3><Link to="/leadership">{featuredLeadership.title} <Arrow /></Link></h3><p>Working across Penn State University and College of Medicine leadership on academic and clinical collaboration showed me that meaningful change also happens across institutions.</p></article>
      </div>
    </section>

    <section className="home-ideas tone-stone" aria-labelledby="ideas-title"><div className="wrap ideas-grid">
      <div><p className="eyebrow">Ideas & perspectives</p><h2 id="ideas-title">The builder mindset.</h2></div>
      <div>{essay ? <><p className="mono-num">Essay · {essay.published}</p><h3>{essay.title}</h3><p className="lead-serif">{essay.subtitle}</p><Link to="/perspectives/$slug" params={{ slug: essay.slug }} className="text-link">Read the essay <Arrow /></Link></>
        : <><blockquote className="lead-serif">“I believe more people in healthcare should have opportunities to participate in responsible innovation, regardless of their previous technical or entrepreneurial experience.”</blockquote><p>What a builder means, five convictions and an illustrative process for working through problems.</p><Link to="/philosophy" className="text-link">Explore the philosophy <Arrow /></Link></>}
        {perspectivesEnabled && !essay && <Link to="/perspectives" className="text-link">All perspectives <Arrow /></Link>}</div>
    </div></section>

    <section className="home-media tone-dark"><div className="wrap">
      <Photo name="speaking" className="wide-photo" />
      <div className="split-heading"><p className="eyebrow">Speaking & conversations</p><h2>What medicine can learn from the way inventors think.</h2><Link to="/speaking" className="text-link on-dark">Speaking & media <Arrow /></Link></div>
      <p className="section-lede">I’m interested in conversations that bring together medicine, engineering, education and entrepreneurship, particularly around how more people can participate in responsible healthcare innovation.</p>
      <p className="mono-num topics-label">Proposed speaking & discussion topics</p>
      <TopicList only={homeTopics} />
      <PodcastFeature compact />
    </div></section>

    <section className="home-pubs" aria-labelledby="academic-title"><div className="wrap">
      <div className="split-heading"><p className="eyebrow">Academic work & recognition</p><h2 id="academic-title">Evidence behind the story</h2><Link to="/research" className="text-link">Research and publications <Arrow /></Link></div>
      <div className="pub-list">{publications.filter(p => p.type === 'Journal article').map(p => <PublicationItem key={p.title} pub={p} compact />)}</div>
      <ThesisFeature />
      <ol className="milestone-rule">{milestones.map(r => <li key={r.title} className="reveal"><span className="mono-num">{r.year}</span><span className="rec-title">{r.title}</span>{r.href ? <a href={r.href} target="_blank" rel="noreferrer" className="rec-source">{r.source} <Arrow external /></a> : <span className="rec-source">{r.source}</span>}</li>)}</ol>
      <Link to="/cv" className="text-link">Full CV <Arrow /></Link>
    </div></section>

    <section className="wrap home-journey" aria-labelledby="journey-title">
      <div className="split-heading"><p className="eyebrow">Professional journey</p><h2 id="journey-title">My Journey</h2><Link to="/about" className="text-link">The full story <Arrow /></Link></div>
      <JourneyTimeline openFirst />
    </section>

    <section className="home-contact tone-forest"><div className="wrap contact-grid">
      <div><p className="eyebrow">Collaboration</p><h2>Better healthcare is something we build together.</h2></div>
      <div><p>I’m interested in connecting with people who are exploring how engineering, medicine, research and education can work together to address meaningful problems.</p><div className="hero-links"><Link to="/contact" className="button-light">Discuss a collaboration <Arrow /></Link><Link to="/speaking" className="text-link on-dark">Speaking & media inquiries <Arrow /></Link><ExternalLink href={profile.linkedin} className="text-link on-dark">Connect on LinkedIn</ExternalLink></div></div>
    </div></section>
  </>;
}
