import { createFileRoute } from '@tanstack/react-router';
import { ventures, pageHead } from '@/content/site';
import { PageIntro, ProjectCard } from '@/components/site/editorial';
export const Route = createFileRoute('/ventures/')({ head: () => pageHead('Ventures', 'SafeStride, IndiYouth and ANANTA: technology, community leadership and humanitarian work.', '/ventures'), component: Ventures });
function Ventures() { return <div className="wrap"><PageIntro eyebrow="VENTURES & INITIATIVES" title={<>Ideas are a beginning.<br /><em>Building is the work.</em></>} description="Projects shaped by questions about health, community and the role technology can play in people's lives." /><div className="project-grid ventures-grid">{ventures.map(p => <ProjectCard key={p.slug} project={p} kind="ventures" />)}</div></div>; }
