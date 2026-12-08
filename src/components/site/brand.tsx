import { Link } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState } from 'react';
import { builderProcess, bios, diagramParts, principles, speakingTopics } from '@/content/brand';
import { useActiveIndex, useEntrance } from '@/hooks/use-in-view';
import { journey, type JourneyMilestone } from '@/content/site';
import { photos, type PhotoKey } from '@/content/photos';
import { Arrow } from './layout';

/** Personal philosophy graphic: three fields assemble on entry; each part can be selected. Illustrative, not a validated model. */
export function PhilosophyDiagram() {
  const [ref, state] = useEntrance<HTMLElement>(0.35);
  const [focus, setFocus] = useState<string | null>(null);
  const part = diagramParts.find(p => p.key === focus);
  return <figure ref={ref} className="philo-diagram" data-entrance={state} data-focus={focus ?? 'none'}>
    <svg viewBox="0 0 420 400" role="img" aria-labelledby="philo-svg-title philo-svg-desc">
      <title id="philo-svg-title">Engineering thinking, medical knowledge and human needs</title>
      <desc id="philo-svg-desc">Three overlapping circles labelled engineering thinking, medical knowledge and human needs. Their shared centre is labelled responsible healthcare innovation.</desc>
      <g className="grid-lines" aria-hidden="true">{[105, 210, 315].map(x => <line key={`v${x}`} x1={x} y1="20" x2={x} y2="390" />)}{[110, 220, 330].map(y => <line key={`h${y}`} x1="10" y1={y} x2="410" y2={y} />)}</g>
      <g className="rings">
        <circle className="ring ring-eng" cx="160" cy="160" r="100" />
        <circle className="ring ring-med" cx="260" cy="160" r="100" />
        <circle className="ring ring-hum" cx="210" cy="246" r="100" />
      </g>
      <g className="ticks" aria-hidden="true"><line x1="210" y1="190" x2="210" y2="58" /><circle cx="210" cy="198" r="4.5" className="node" /><circle cx="210" cy="198" r="11" className="node-ring" /></g>
      <text x="96" y="132" className="d-label l-eng">Engineering</text><text x="96" y="150" className="d-label l-eng">thinking</text>
      <text x="262" y="132" className="d-label l-med">Medical</text><text x="262" y="150" className="d-label l-med">knowledge</text>
      <text x="210" y="318" className="d-label l-hum" textAnchor="middle">Human needs</text>
      <text x="210" y="46" className="d-annot l-core" textAnchor="middle">Responsible healthcare innovation</text>
      <text x="14" y="390" className="d-coord" aria-hidden="true">FIG. 1</text>
    </svg>
    <div className="diagram-parts" role="group" aria-label="Explore the parts of the diagram">
      {diagramParts.map(p => <button key={p.key} type="button" aria-pressed={focus === p.key} onClick={() => setFocus(focus === p.key ? null : p.key)} className={`part-${p.key}`}>{p.label}</button>)}
    </div>
    <p className="diagram-explain" aria-live="polite">{part ? <><strong>{part.label}.</strong> {part.body}</> : 'Select a part to read why it matters.'}</p>
    <details className="diagram-static"><summary>Read all four parts</summary><dl>{diagramParts.map(p => <div key={p.key}><dt>{p.label}</dt><dd>{p.body}</dd></div>)}</dl></details>
    <figcaption>Fig. 1 · A personal way of picturing the work, not a validated conceptual model.</figcaption>
  </figure>;
}

export function Principles({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  return <ol className={`principles tone-${tone}`}>{principles.map((p, i) => <li key={p.title} className="reveal"><span className="mono-num">0{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>;
}

/** Keyboard-accessible iterative loop. Each step is a tab; the panel always shows text, so it works without JavaScript styling. */
export function BuilderProcess() {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const step = builderProcess[active]!;
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = builderProcess.length;
    const next = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i + 1) % n : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i - 1 + n) % n : e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : -1;
    if (next < 0) return;
    e.preventDefault(); setActive(next); refs.current[next]?.focus();
  };
  return <div className="process" data-active={active}>
    <div className="process-loop">
      <svg viewBox="0 0 300 300" aria-hidden="true" className="process-ring">
        <circle cx="150" cy="150" r="118" className="ring-track" />
        <circle cx="150" cy="150" r="118" className="ring-arc" pathLength={100} style={{ transform: `rotate(${-90 + active * 72}deg)` }} />
        {builderProcess.map((s, i) => { const a = (i * 72 - 90) * Math.PI / 180; return <circle key={s.step} cx={150 + 118 * Math.cos(a)} cy={150 + 118 * Math.sin(a)} r={i === active ? 7 : 4} className={`ring-node ${i === active ? 'on' : ''}`} />; })}
        <text x="150" y="146" textAnchor="middle" className="ring-center">0{active + 1}</text><text x="150" y="168" textAnchor="middle" className="ring-sub">then repeat</text>
      </svg>
      <div role="tablist" aria-label="An illustrative builder process" className="process-steps">
        {builderProcess.map((s, i) => <button key={s.step} ref={el => { refs.current[i] = el; }} role="tab" type="button" id={`${id}-tab-${i}`} aria-selected={active === i} aria-controls={`${id}-panel`} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => onKey(e, i)} className={`process-step step-${i}`}><span className="mono-num">0{i + 1}</span>{s.step}</button>)}
      </div>
    </div>
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="process-panel" aria-live="polite">
      <div key={active} className="panel-swap"><p className="mono-num">Step 0{active + 1} of 05 · then repeat</p><h3>{step.step}</h3><p>{step.body}</p></div>
      <button type="button" className="text-link process-next" onClick={() => setActive((active + 1) % builderProcess.length)}>{active === builderProcess.length - 1 ? 'Back to Observe' : `Next: ${builderProcess[active + 1]!.step}`} <Arrow /></button>
    </div>
    <details className="process-static"><summary>Read all five steps</summary><ol>{builderProcess.map(s => <li key={s.step}><strong>{s.step}.</strong> {s.body}</li>)}</ol></details>
    <p className="note">A summary of familiar engineering and scientific problem-solving, not a proprietary or validated method. In practice it rarely runs in a straight line.</p>
  </div>;
}

export function JourneyLinkTo({ j, className = 'text-link' }: { j: JourneyMilestone; className?: string }) {
  const l = j.link;
  return 'slug' in l ? <Link to={l.to} params={{ slug: l.slug }} className={className}>{j.linkLabel} <Arrow /></Link> : <Link to={l.to} {...(l.hash ? { hash: l.hash } : {})} className={className}>{j.linkLabel} <Arrow /></Link>;
}

/** Expandable professional journey. Uses native details elements, so it works with keyboard and without animation. */
export function JourneyTimeline({ tone = 'light', openFirst = false }: { tone?: 'light' | 'dark'; openFirst?: boolean }) {
  return <ol className={`journey-timeline tone-${tone}`}>{journey.map((j, i) => <li key={j.chapter} className="reveal">
    <details open={openFirst && i === 0}>
      <summary><span className="mono-num">Ch. 0{i + 1} · {j.period}</span><span className="jt-title">{j.chapter}<span className="jt-sub">{j.title}</span></span><span className="jt-toggle" aria-hidden="true" /></summary>
      <div className="jt-body">
        {j.photo ? <img src={photos[j.photo].src} alt="" width={photos[j.photo].width} height={photos[j.photo].height} loading="lazy" /> : <span className="jt-type" aria-hidden="true">0{i + 1}</span>}
        <div><p className="jt-summary">{j.summary}</p><ul>{j.items.map(t => <li key={t}>{t}</li>)}</ul>{j.reflection && <p className="jt-reflection">{j.reflection}</p>}{j.photoCaption && <p className="jt-credit">Image: {j.photoCaption}</p>}
          <JourneyLinkTo j={j} /></div>
      </div>
    </details>
  </li>)}</ol>;
}

/** About page documentary: a sticky visual column follows the chapter being read. Mobile shows each chapter's image inline. */
export function Documentary({ chapters }: { chapters: { heading: string; body: string[] }[] }) {
  const [refs, active] = useActiveIndex(journey.length);
  return <div className="documentary">
    <div className="doc-visual" aria-hidden="true">
      <div className="doc-progress"><span style={{ transform: `scaleY(${(active + 1) / journey.length})` }} /></div>
      {journey.map((j, i) => <div key={j.chapter} className={`doc-frame ${i === active ? 'on' : ''}`}>
        {j.photo ? <img src={photos[j.photo].src} alt="" width={photos[j.photo].width} height={photos[j.photo].height} loading={i === 0 ? 'eager' : 'lazy'} /> : <div className="doc-type"><span>0{i + 1}</span><p>{j.items.slice(0, 3).join(' · ')}</p></div>}
        <p className="doc-label"><span className="mono-num">Chapter 0{i + 1} · {j.period}</span>{j.chapter}</p>
      </div>)}
    </div>
    <div className="doc-chapters">{journey.map((j, i) => <section key={j.chapter} ref={el => { refs.current[i] = el; }} data-index={i} className={`doc-chapter ${i === active ? 'on' : ''}`} aria-labelledby={`doc-${i}`}>
      {j.photo ? <img className="doc-inline" src={photos[j.photo].src} alt="" width={photos[j.photo].width} height={photos[j.photo].height} loading="lazy" /> : <span className="doc-inline doc-inline-type" aria-hidden="true">0{i + 1}</span>}
      <p className="mono-num">Chapter 0{i + 1} · {j.period}</p><h2 id={`doc-${i}`}>{j.chapter}</h2>
      {(chapters[i]?.body ?? [j.summary]).map(p => <p key={p}>{p}</p>)}
      <ul className="doc-facts">{j.items.map(t => <li key={t}>{t}</li>)}</ul>
      {j.photoCaption && <p className="jt-credit">Image: {j.photoCaption}</p>}
      <JourneyLinkTo j={j} />
    </section>)}</div>
  </div>;
}

/** Image that opens a larger accessible view in a native dialog. */
export function LightboxImage({ name, caption }: { name: PhotoKey; caption?: string | undefined }) {
  const ref = useRef<HTMLDialogElement>(null);
  const p = photos[name];
  return <figure className="photo lightbox-figure">
    <button type="button" className="lightbox-trigger" onClick={() => ref.current?.showModal()} aria-label={`Enlarge image: ${p.alt}`}><img src={p.src} alt={p.alt} width={p.width} height={p.height} decoding="async" /><span className="mono-num lightbox-hint" aria-hidden="true">Enlarge +</span></button>
    {caption && <figcaption>{caption}</figcaption>}
    <dialog ref={ref} className="lightbox" aria-label={p.alt} onClick={e => { if (e.target === ref.current) ref.current?.close(); }}>
      <img src={p.src} alt={p.alt} width={p.width} height={p.height} />{caption && <p>{caption}</p>}
      <button type="button" className="button-light" onClick={() => ref.current?.close()} autoFocus>Close</button>
    </dialog>
  </figure>;
}

export function CopyButton({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => { if (!copied) return; const t = setTimeout(() => setCopied(false), 2400); return () => clearTimeout(t); }, [copied]);
  return <button type="button" className="copy-button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); } }}>{copied ? 'Copied ✓' : label}<span className="sr-only" aria-live="polite">{copied ? `${label}: copied to clipboard` : ''}</span></button>;
}

export function TopicList({ only }: { only?: string[] }) {
  const limit = Boolean(only);
  const list = only ? speakingTopics.filter(t => only.includes(t.title)) : speakingTopics;
  return <ol className="topic-list">{list.map((t, i) => <li key={t.title} className="reveal"><span className="mono-num">T.0{i + 1}</span><div><h3>{t.title}</h3><p className="topic-summary">{t.summary}</p>{!limit && <><p>{t.body}</p><p className="topic-audience"><span className="mono-num">Suitable for</span> {t.audiences}</p></>}</div></li>)}</ol>;
}

/** Speaking page: the signature topic as a feature, the other five as an editorial index. */
export function TopicShowcase() {
  const [flagship, ...rest] = speakingTopics;
  return <div className="topic-showcase">
    <article className="topic-flagship tone-forest">
      <p className="eyebrow">Signature topic · Proposed</p><h3>{flagship!.title}</h3><p className="topic-flag-sub">{flagship!.summary}</p><p>{flagship!.body}</p>
      <p className="topic-audience"><span className="mono-num">Suitable for</span> {flagship!.audiences}</p>
    </article>
    <ol className="topic-index">{rest.map((t, i) => <li key={t.title}><span className="mono-num">T.0{i + 2}</span><div><h3>{t.title}</h3><p className="topic-summary">{t.summary}</p><p>{t.body}</p><p className="topic-audience"><span className="mono-num">Suitable for</span> {t.audiences}</p></div></li>)}</ol>
  </div>;
}

export function BioBlock() {
  return <div className="bio-grid">
    <article><div className="bio-head"><p className="eyebrow">Short biography</p><CopyButton text={bios.short} label="Copy short bio" /></div><p>{bios.short}</p></article>
    <article><div className="bio-head"><p className="eyebrow">Extended biography</p><CopyButton text={bios.extended.join('\n\n')} label="Copy extended bio" /></div>{bios.extended.map(b => <p key={b}>{b}</p>)}</article>
  </div>;
}


