import { createFileRoute } from '@tanstack/react-router';
import { cv, pageHead, publications } from '@/content/site';
import { PageIntro, Photo, PublicationItem } from '@/components/site/editorial';
import publicCv from '@/assets/dev-public-cv-reviewed.pdf.asset.json';
export const Route = createFileRoute('/cv')({ head: () => pageHead('CV', 'The professional record of Dev Lochan: education, research, publications, entrepreneurship, leadership and honors.', '/cv'), component: CV });
function CV() {
  return <>
    <PageIntro eyebrow="Curriculum vitae" title="Professional record" description="Medical student at Penn State College of Medicine, with a background in biomedical research, invention, entrepreneurship and STEM mentorship." />
    <div className="wrap cv-layout">
      <aside className="cv-aside"><Photo name="medical" className="cv-photo" priority /><div className="cv-download"><p className="eyebrow">Public CV</p><p>One-page PDF · Updated December 2026</p><a href={publicCv.url} download="Dev-Lochan-Public-CV.pdf" className="button-primary">Download PDF <span aria-hidden="true">↓</span></a></div></aside>
      <div className="cv-body">
        {cv.map(sec => <section key={sec.heading} className="cv-section reveal"><h2>{sec.heading}</h2>{sec.entries.map(e => <div key={e.title + e.org} className="cv-entry"><span className="cv-period">{e.period ?? ''}</span><div><h3>{e.title}</h3><p className="organization">{e.org}</p>{e.detail && <p>{e.detail}</p>}</div></div>)}</section>)}
        <section className="cv-section"><h2>Publications and academic work</h2><div className="pub-list">{publications.map(p => <PublicationItem key={p.title} pub={p} />)}</div></section>
      </div>
    </div>
  </>;
}
