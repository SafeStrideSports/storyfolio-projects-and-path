import { createFileRoute } from '@tanstack/react-router';
import { timeline, pageHead } from '@/content/site';
import { Experience, PageIntro } from '@/components/site/editorial';
import publicCv from '@/assets/dev-public-cv.pdf.asset.json';
export const Route = createFileRoute('/cv')({ head: () => pageHead('Curriculum Vitae', 'A selected professional timeline of Dev Lochan’s education, biomedical research, entrepreneurship and leadership.', '/cv'), component: CV });
function CV() { return <div className="wrap"><PageIntro eyebrow="CURRICULUM VITAE" title={<>A path of<br /><em>continued discovery.</em></>} description="Selected education, research, entrepreneurship and leadership. A professional timeline, rather than the whole story." /><div className="cv-notice"><p className="eyebrow">PUBLIC DOCUMENT</p><p>Selected public CV · Updated December 2026</p><a href={publicCv.url} download="Dev-Lochan-Public-CV.pdf" className="text-link">Download public CV (PDF) <span aria-hidden="true">↓</span></a></div><div className="experience-list">{timeline.map(e => <Experience key={e.title} {...e} />)}</div></div>; }
