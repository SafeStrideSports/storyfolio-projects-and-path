import { createFileRoute, Link } from '@tanstack/react-router';
import { currentRoles, journey, pageHead, profile, publications, recognition, research, ventures } from '@/content/site';
import { Photo, PodcastFeature, PublicationItem, ThesisFeature } from '@/components/site/editorial';
import { Arrow, ExternalLink } from '@/components/site/layout';
import { photos, tissueCredit } from '@/content/photos';

export const Route = createFileRoute('/')({
  head: () => ({ ...pageHead('Home', profile.introduction, '/'), scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.url, sameAs: [profile.linkedin], jobTitle: 'Medical student, researcher and founder', alumniOf: 'The Pennsylvania State University' }) }] }),
  component: Home,
});

function Home() {
  const safestride = ventures[0]!;
  const [regen, invention] = research;
  return <>
    <section className="home-hero tone-dark">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">{profile.identity}</p>
          <h1>Dev Lochan</h1>
          <p className="hero-headline">{profile.headline}</p>
          <p className="hero-description">{profile.introduction}</p>
          <div className="hero-links"><a className="button-primary" href="#work">Explore my work <Arrow /></a><Link to="/about" className="button-ghost">About me</Link><Link to="/cv" className="text-link">View CV <Arrow /></Link></div>
        </div>
        <div className="hero-portrait"><img src={photos.hero.src} alt={photos.hero.alt} width={photos.hero.width} height={photos.hero.height} fetchPriority="high" /></div>
      </div>
      <div className="wrap roles" aria-label="Current roles">{currentRoles.map(r => <div key={r.title}><p className="role-title">{r.title}</p>{r.href ? <ExternalLink href={r.href} className="role-org">{r.org}</ExternalLink> : <p className="role-org">{r.org}</p>}<p className="role-note">{r.note}</p></div>)}</div>
    </section>

    <section className="recognition wrap" aria-labelledby="recognition-title">
      <div className="split-heading"><p className="eyebrow">Career highlights</p><h2 id="recognition-title">Selected Milestones</h2></div>
      <ol className="recognition-list">{recognition.map(r => <li key={r.title} className="reveal"><span className="rec-year">{r.year}</span><span className="rec-title">{r.title}</span>{r.href ? <a href={r.href} target="_blank" rel="noreferrer" className="rec-source">{r.source} <Arrow external /></a> : <span className="rec-source">{r.source}</span>}</li>)}</ol>
    </section>

    <section id="work" className="flagship tone-forest">
      <div className="wrap flagship-grid">
        <Photo name="safestride" caption="Brand concept visual. Not a record of athlete testing or team partnerships." className="flagship-photo" />
        <div className="flagship-copy reveal"><p className="eyebrow">Flagship venture · Founder & CEO · Since 2024</p><h2>SafeStride</h2><p className="lead">{safestride.subtitle}</p><p>{safestride.description}</p><div className="hero-links"><Link to="/ventures/$slug" params={{ slug: 'safestride' }} className="button-light">Read about SafeStride <Arrow /></Link><ExternalLink href={profile.safestride} className="text-link on-dark">safestridesports.com</ExternalLink></div></div>
      </div>
    </section>

    <section className="wrap featured" aria-labelledby="featured-title">
      <div className="split-heading"><p className="eyebrow">Research, leadership and invention</p><h2 id="featured-title">Selected Projects</h2></div>
      <div className="featured-grid">
        <article className="feature-text reveal"><Photo name="tissue" caption={tissueCredit.caption} /><ExternalLink href={tissueCredit.url}>Image source & rights</ExternalLink><p className="eyebrow">{regen!.category} · {regen!.period}</p><h3><Link to="/research/$slug" params={{ slug: regen!.slug }}>{regen!.title} <Arrow /></Link></h3><p>{regen!.description}</p><ul className="tag-list">{regen!.areas.slice(0, 4).map(a => <li key={a}>{a}</li>)}</ul></article>
        <article className="feature-photo reveal"><Link to="/leadership" className="photo-link"><img src={photos.seal.src} alt="" width={photos.seal.width} height={photos.seal.height} loading="lazy" /></Link><p className="eyebrow">Institutional leadership · 2024</p><h3><Link to="/leadership">The inaugural Presidential Internship <Arrow /></Link></h3><p>Working across Penn State University and College of Medicine leadership on academic and clinical collaboration.</p></article>
        <article className="feature-photo feature-ankle reveal"><Link to="/research/$slug" params={{ slug: invention!.slug }} className="photo-link"><img src={photos.ankle.src} alt="" width={photos.ankle.width} height={photos.ankle.height} loading="lazy" /></Link><p className="eyebrow">{invention!.category} · {invention!.period}</p><h3><Link to="/research/$slug" params={{ slug: invention!.slug }}>{invention!.title} <Arrow /></Link></h3><p>{invention!.description}</p></article>
      </div>
    </section>

    <section className="home-pubs tone-stone"><div className="wrap">
      <div className="split-heading"><p className="eyebrow">Research and publications</p><h2>Selected academic work</h2><Link to="/research" className="text-link">All research and publications <Arrow /></Link></div>
      <div className="pub-list">{publications.filter(p => p.type === 'Journal article').map(p => <PublicationItem key={p.title} pub={p} compact />)}</div>
      <ThesisFeature />
    </div></section>

    <section className="home-media tone-dark"><div className="wrap">
      <div className="split-heading"><p className="eyebrow">Media and speaking</p><h2>Media & Conversations</h2><Link to="/media" className="text-link on-dark">Media archive <Arrow /></Link></div>
      <Photo name="speaking" className="wide-photo" />
      <PodcastFeature compact />
    </div></section>

    <section className="wrap home-journey" aria-labelledby="journey-title">
      <div className="split-heading"><p className="eyebrow">Professional journey</p><h2 id="journey-title">My Journey</h2><Link to="/about" className="text-link">The full story <Arrow /></Link></div>
      <ol className="journey-strip">{journey.map(j => <li key={j.period} className="reveal"><Link to={j.to} {...(j.hash ? { hash: j.hash } : {})} className="journey-link">{j.photo && <img src={photos[j.photo].src} alt="" width={photos[j.photo].width} height={photos[j.photo].height} loading="lazy" />}<span className="j-period">{j.period}</span><span className="j-title">{j.title} <Arrow /></span></Link></li>)}</ol>
    </section>

    <section className="home-contact tone-forest"><div className="wrap contact-grid">
      <div><p className="eyebrow">Collaboration</p><h2>Working on a question in medicine, research or health technology?</h2></div>
      <div><p>I’m glad to hear from research collaborators, physicians, founders, institutions and media organizations.</p><div className="hero-links"><Link to="/contact" className="button-light">Get in touch <Arrow /></Link><ExternalLink href={profile.linkedin} className="text-link on-dark">LinkedIn</ExternalLink></div></div>
    </div></section>
  </>;
}
