import { createFileRoute, Link } from '@tanstack/react-router';
import { ventures, pageHead, profile } from '@/content/site';
import { PageIntro, Photo } from '@/components/site/editorial';
import { Arrow, ExternalLink } from '@/components/site/layout';
export const Route = createFileRoute('/ventures/')({ head: () => pageHead('Ventures', 'SafeStride, Dev Lochan’s sports technology company, and earlier initiatives IndiYouth and ANANTA.', '/ventures'), component: Ventures });
function Ventures() {
  const [flagship, ...earlier] = ventures;
  return <>
    <PageIntro eyebrow="Ventures" title="Ventures and initiatives" description="SafeStride is the company I lead today. Before it, I started two community organizations that taught me how to build something with other people." />
    <section className="flagship tone-forest"><div className="wrap flagship-grid">
      <Photo name="safestride" caption={flagship!.photoCaption} className="flagship-photo" priority />
      <div className="flagship-copy"><p className="eyebrow">Current · {flagship!.context} · {flagship!.period}</p><h2>{flagship!.title}</h2><p className="lead">{flagship!.subtitle}</p><p>{flagship!.description}</p><div className="hero-links"><Link to="/ventures/$slug" params={{ slug: 'safestride' }} className="button-light">The SafeStride story <Arrow /></Link><ExternalLink href={profile.safestride} className="text-link on-dark">Visit website</ExternalLink></div></div>
    </div></section>
    <section className="wrap page-section"><div className="split-heading"><p className="eyebrow">Earlier initiatives</p><h2>Community and service</h2></div>
      <div className="initiatives">{earlier.map(v => <article key={v.slug} className="initiative reveal"><p className="eyebrow">{v.category} · {v.period}</p><h3><Link to="/ventures/$slug" params={{ slug: v.slug }}>{v.title} <Arrow /></Link></h3><p className="organization">{v.context}</p><p>{v.description}</p></article>)}</div>
    </section>
  </>;
}
