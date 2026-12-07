import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { navigation, profile } from '@/content/site';

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true" className="link-arrow">{diagonal ? '↗' : '↗'}</span>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setReady(true); }, []);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header wrap">
      <Link to="/" className="site-name" aria-label="Dev Lochan home" onClick={() => setOpen(false)}>Dev Lochan<span className="name-dot">.</span></Link>
      <nav aria-label="Main navigation" className="desktop-nav">{navigation.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }}>{item.label}</Link>)}</nav>
      <Link to="/contact" className="header-contact">Let’s connect <Arrow /></Link>
      <button type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} disabled={!ready}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '−' : '+'}</span></button>
    </header>
    {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav wrap">{navigation.map(item => <Link key={item.to} to={item.to} onClick={() => setOpen(false)}>{item.label}</Link>)}<Link to="/cv" onClick={() => setOpen(false)}>CV</Link><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></nav>}
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer wrap">
    <div className="footer-top"><Link to="/" className="site-name">Dev Lochan<span className="name-dot">.</span></Link><p>Medicine. Science. Technology.<br />A continuing conversation.</p><div className="footer-links"><Link to="/contact">Contact <Arrow /></Link><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a><Link to="/cv">Curriculum vitae <Arrow /></Link></div></div>
    <div className="footer-bottom"><span>© 2026 Dev Lochan</span><span>Built with curiosity. Grounded in purpose.</span><a href="#top">Back to top ↑</a></div>
  </footer>;
}
