import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead } from '@/content/site';
import { PageIntro } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';
export const Route = createFileRoute('/writing')({ head: () => pageHead('Writing', 'Future reflections by Dev Lochan on medicine, artificial intelligence, science and entrepreneurship.', '/writing'), component: Writing });
function Writing() { return <div className="wrap writing-page"><PageIntro eyebrow="NOTES & PERSPECTIVES" title={<>Thinking,<br /><em>in writing.</em></>} description="A space for considered reflections on medicine, artificial intelligence, science and the experience of building." /><div className="writing-empty"><span className="eyebrow">A BLANK PAGE, FOR NOW</span><h2>Some thoughts need time.</h2><p>No articles have been published here yet.<br />When there’s something worth sharing, you’ll find it here.</p><Link to="/research" className="text-link">Explore the work in the meantime <Arrow /></Link></div></div>; }
