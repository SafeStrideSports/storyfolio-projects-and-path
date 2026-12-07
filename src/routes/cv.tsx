import { createFileRoute } from '@tanstack/react-router';
import { timeline, pageHead } from '@/content/site';
import { Experience, PageIntro } from '@/components/site/editorial';
export const Route = createFileRoute('/cv')({ head: () => pageHead('Curriculum Vitae', 'A selected professional timeline of Dev Lochan’s education, biomedical research, entrepreneurship and leadership.', '/cv'), component: CV });
function CV() { return <div className="wrap"><PageIntro eyebrow="CURRICULUM VITAE" title={<>A path of<br /><em>continued discovery.</em></>} description="Selected education, research, entrepreneurship and leadership. A professional timeline, rather than the whole story." /><div className="cv-notice"><p className="eyebrow">PUBLIC DOCUMENT</p><p>An approved downloadable CV will be available here once finalized.</p></div><div className="experience-list">{timeline.map(e => <Experience key={e.title} {...e} />)}</div></div>; }
