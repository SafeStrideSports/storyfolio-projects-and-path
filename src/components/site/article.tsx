import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { articles, readingMinutes, type Article } from '@/content/articles';
import { bios } from '@/content/brand';
import { CopyButton } from './brand';
import { Arrow, ExternalLink } from './layout';
import { profile } from '@/content/site';

function ReadingProgress() {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0); };
    on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="reading-progress" role="progressbar" aria-label="Reading progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(pct)}><span style={{ width: `${pct}%` }} /></div>;
}

/** Template for approved Perspectives entries. Only rendered for articles with status 'published'. */
export function ArticleView({ article }: { article: Article }) {
  const related = articles.filter(a => a.status === 'published' && article.related.includes(a.slug));
  const headed = article.sections.filter(s => s.heading);
  return <article className="article-page">
    <ReadingProgress />
    <header className="wrap article-head"><Link to="/perspectives" className="back-link">← Perspectives</Link><p className="eyebrow">{article.topics.join(' · ')}</p><h1>{article.title}</h1><p className="intro-description">{article.subtitle}</p>
      <p className="mono-num">{article.author}{article.published ? ` · ${article.published}` : ''}{article.revised ? ` · Revised ${article.revised}` : ''} · {readingMinutes(article)} min read</p></header>
    <div className="wrap article-layout">
      {headed.length > 1 && <nav aria-label="Sections" className="article-toc"><ol>{headed.map((s, i) => <li key={s.heading}><a href={`#s-${i}`}>{s.heading}</a></li>)}</ol></nav>}
      <div className="article-body">{article.sections.map((s, i) => <section key={i} id={`s-${i}`}>{s.heading && <h2>{s.heading}</h2>}{s.paragraphs.map(p => <p key={p}>{p}</p>)}</section>)}
        {article.sources.length > 0 && <section className="article-sources"><h2>Sources</h2><ol>{article.sources.map(s => <li key={s.url}><ExternalLink href={s.url}>{s.label}</ExternalLink></li>)}</ol></section>}
        <footer className="article-foot"><p className="eyebrow">About the author</p><p>{bios.short}</p><CopyButton text={`${profile.url}/perspectives/${article.slug}`} label="Copy link to share" /></footer>
        {related.length > 0 && <nav aria-label="Related" className="article-related">{related.map(r => <Link key={r.slug} to="/perspectives/$slug" params={{ slug: r.slug }} className="text-link">{r.title} <Arrow /></Link>)}</nav>}
      </div>
    </div>
  </article>;
}
