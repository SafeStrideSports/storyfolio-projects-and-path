import { Link, useRouterState } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { navigation, profile, workLinks } from '@/content/site';
import { perspectivesEnabled } from '@/content/articles';

export function Arrow({ external = false }: { external?: boolean }) {
  return <span aria-hidden="true" className="link-arrow">{external ? '↗' : '→'}</span>;
}

export function ExternalLink({ href, children, className = 'text-link' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a className={className} href={href} target="_blank" rel="noreferrer">{children} <Arrow external /><span className="sr-only"> (opens in a new tab)</span></a>;
}

const navItems = perspectivesEnabled ? [...navigation.slice(0, 3), { label: 'Perspectives', to: '/perspectives' } as const, ...navigation.slice(3)] : [...navigation];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = useRouterState({ select: s => s.location.pathname });
  useEffect(() => { setReady(true); }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="site-name" aria-label="Dev Lochan, home">Dev Lochan</Link>
        <nav aria-label="Main navigation" className="desktop-nav">{navItems.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active', 'aria-current': 'page' }}>{item.label}</Link>)}</nav>
        <Link to="/contact" className="header-contact" activeProps={{ className: 'active' }}>Contact</Link>
        <button type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)} disabled={!ready}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-nav wrap">{navItems.map(item => <Link key={item.to} to={item.to} activeProps={{ className: 'active' }}>{item.label}</Link>)}<Link to="/contact" activeProps={{ className: 'active' }}>Contact</Link></nav>}
    </header>
  </>;
}

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-top">
        <div><Link to="/" className="footer-name">Dev Lochan</Link><p className="footer-signature">Medicine needs builders.</p><p>Medical student, inventor and founder of SafeStride, bringing engineering thinking into medicine.</p></div>
        <nav aria-label="Footer navigation" className="footer-nav">{navItems.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}{workLinks.map(item => <Link key={item.to} to={item.to}>{item.label}</Link>)}<Link to="/media">Media archive</Link><Link to="/contact">Contact</Link></nav>
        <div className="footer-external"><ExternalLink href={profile.linkedin} className="footer-ext">LinkedIn</ExternalLink><ExternalLink href={profile.safestride} className="footer-ext">SafeStride</ExternalLink></div>
      </div>
      <div className="footer-bottom"><span>© 2026 Dev Lochan</span><span>Medical student · Penn State College of Medicine</span><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>;
}
