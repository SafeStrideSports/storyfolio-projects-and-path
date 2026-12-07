import { createFileRoute, Link } from '@tanstack/react-router';
import { pageHead, profile, research, ventures } from '@/content/site';
import { Portrait, ProjectCard } from '@/components/site/editorial';
import { Arrow } from '@/components/site/layout';

export const Route = createFileRoute('/')({
  head: () => ({ ...pageHead('Home', profile.introduction, '/'), scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: profile.name, url: profile.url, sameAs: [profile.linkedin], jobTitle: 'Medical student, researcher and founder' }) }] }),
  component: Home,
});

function Home() {
  return <>
    <section className="home-intro wrap">
      <div className="hero-copy"><p className="eyebrow hero-eyebrow"><span className="status-dot" /> MEDICINE · SCIENCE · ENTREPRENEURSHIP</p><h1>Building at the<br className="desktop-break" /> intersection of<br className="desktop-break" /> medicine and<br className="desktop-break" /> <em>technology.</em></h1><p className="hero-description">{profile.introduction}</p><div className="hero-links"><a className="button-primary" href="#selected-work">Explore my work <Arrow /></a><Link to="/about" className="text-link">A little about me <Arrow /></Link></div></div>
      <div className="hero-portrait"><Portrait /></div>
    </section>
    <section className="current-strip wrap" aria-label="Current roles"><p className="eyebrow">CURRENTLY</p><div><span className="current-title">Medical student</span><span>Penn State College of Medicine · MD ’29 anticipated</span></div><div><span className="current-title">Founder & CEO</span><a href="https://safestridesports.com/" target="_blank" rel="noreferrer">SafeStride <Arrow /></a></div><div><span className="current-title">Biomedical researcher</span><span>Regenerative medicine & translational science</span></div></section>
    <section id="selected-work" className="selected-section wrap"><div className="section-heading"><div><p className="eyebrow">A FEW THINGS I’M WORKING ON</p><h2>Selected <em>work.</em></h2></div><p>Different disciplines.<br />A shared interest in human health.</p></div><div className="project-grid">{ventures.slice(0, 1).map(p => <ProjectCard key={p.slug} project={p} kind="ventures" />)}{research.slice(0, 1).map(p => <ProjectCard key={p.slug} project={p} kind="research" />)}<article className="project-card"><Link to="/leadership" className="project-image-link" aria-label="Explore the Presidential Internship"><div className="project-visual visual-presidential"><span className="visual-top">PENN STATE UNIVERSITY</span><div className="presidential-type">Connecting<br /><em>people & possibility.</em></div><span className="visual-bottom">THE INAUGURAL PRESIDENTIAL INTERNSHIP</span></div></Link><div className="project-card-copy"><p className="eyebrow">Leadership · Institutional collaboration</p><Link to="/leadership" className="project-title"><h3>The Presidential Internship</h3><Arrow /></Link><p>Working across university and medical leadership to bring academic and clinical perspectives closer together.</p></div></article>{research.slice(1).map(p => <ProjectCard key={p.slug} project={p} kind="research" />)}</div></section>
    <section className="perspective-section"><div className="wrap perspective-grid"><p className="eyebrow">THE THREAD THAT CONNECTS IT ALL</p><div><h2>Curiosity is the starting point.<br /><em>People are the purpose.</em></h2><p>From an early invention about the way we move to research on the way tissue heals, I keep returning to the same question: how can science and technology better serve human health?</p><Link to="/about" className="text-link">More about my journey <Arrow /></Link></div></div></section>
    <section className="home-contact wrap"><p className="eyebrow">AN OPEN CONVERSATION</p><h2>Good work starts<br />with a <em>conversation.</em></h2><div><p>Research, ideas, collaborations, or a shared curiosity.<br />I’d be glad to connect.</p><Link to="/contact" className="text-link">Get in touch <Arrow /></Link></div></section>
  </>;
}
