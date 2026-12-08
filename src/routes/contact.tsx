import { createFileRoute } from '@tanstack/react-router';
import { profile, pageHead } from '@/content/site';
import { PageIntro } from '@/components/site/editorial';
import { ExternalLink } from '@/components/site/layout';
export const Route = createFileRoute('/contact')({ head: () => pageHead('Contact', 'Contact Dev Lochan about research collaboration, health technology, speaking or media.', '/contact'), component: Contact });
const reasons = ['Research collaboration', 'Physicians and clinical colleagues', 'Technology and health startups', 'Academic institutions', 'Media and interviews', 'Speaking invitations'];
function Contact() {
  return <>
    <PageIntro eyebrow="Contact" title="Get in touch" description="LinkedIn is the best way to reach me. I read every message, and I’m especially glad to hear about research, health technology and speaking opportunities." />
    <div className="wrap contact-layout">
      <div className="contact-options">
        <div><p className="eyebrow">Professional messages</p><ExternalLink href={profile.linkedin} className="contact-big-link">Message me on LinkedIn</ExternalLink></div>
        <div><p className="eyebrow">SafeStride inquiries</p><ExternalLink href={profile.safestride} className="contact-big-link">safestridesports.com</ExternalLink></div>
        {profile.email && <div><p className="eyebrow">Email</p><a className="contact-big-link" href={`mailto:${profile.email}`}>{profile.email}</a></div>}
      </div>
      <aside><p className="eyebrow">I’m happy to talk about</p><ul className="reason-list">{reasons.map(r => <li key={r}>{r}</li>)}</ul></aside>
    </div>
  </>;
}
