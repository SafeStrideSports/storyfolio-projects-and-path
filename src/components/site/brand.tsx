import { Link } from '@tanstack/react-router';
import { useEffect, useId, useRef, useState } from 'react';
import { builderProcess, bios, principles, speakingTopics } from '@/content/brand';
import { journey } from '@/content/site';
import { photos, type PhotoKey } from '@/content/photos';
import { Arrow } from './layout';

/** Personal philosophy graphic: three overlapping fields. Illustrative, not a validated model. */
export function PhilosophyDiagram() {
  return <figure className="philo-diagram reveal-draw">
    <svg viewBox="0 0 420 380" role="img" aria-labelledby="philo-title philo-desc">
      <title id="philo-title">Engineering thinking, medical knowledge and human needs</title>
      <desc id="philo-desc">Three overlapping circles labelled engineering thinking, medical knowledge and human needs. Their shared centre is labelled responsible healthcare innovation.</desc>
      <g className="grid-lines" aria-hidden="true">{[60, 120, 180, 240, 300, 360].map(x => <line key={`v${x}`} x1={x} y1="0" x2={x} y2="380" />)}{[60, 120, 180, 240, 300].map(y => <line key={`h${y}`} x1="0" y1={y} x2="420" y2={y} />)}</g>
      <g className="rings"><circle cx="160" cy="140" r="104" /><circle cx="260" cy="140" r="104" /><circle cx="210" cy="226" r="104" /></g>
      <g className="ticks" aria-hidden="true"><line x1="210" y1="158" x2="210" y2="46" /><circle cx="210" cy="174" r="5" className="node" /></g>
      <text x="92" y="100" className="d-label">Engineering</text><text x="92" y="118" className="d-label">thinking</text>
      <text x="262" y="100" className="d-label">Medical</text><text x="262" y="118" className="d-label">knowledge</text>
      <text x="210" y="300" className="d-label" textAnchor="middle">Human needs</text>
      <text x="210" y="36" className="d-annot" textAnchor="middle">Responsible healthcare innovation</text>
      <text x="8" y="372" className="d-coord" aria-hidden="true">FIG. 1</text>
    </svg>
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
  return <div className="process">
    <div className="process-loop">
      <svg viewBox="0 0 300 300" aria-hidden="true" className="process-ring"><circle cx="150" cy="150" r="118" /><path d="M150 32 a118 118 0 0 1 102 59" className="ring-arc" style={{ transform: `rotate(${active * 72}deg)` }} /></svg>
      <div role="tablist" aria-label="An illustrative builder process" className="process-steps">
        {builderProcess.map((s, i) => <button key={s.step} ref={el => { refs.current[i] = el; }} role="tab" type="button" id={`${id}-tab-${i}`} aria-selected={active === i} aria-controls={`${id}-panel`} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)} onKeyDown={e => onKey(e, i)} className={`process-step step-${i}`}><span className="mono-num">0{i + 1}</span>{s.step}</button>)}
      </div>
    </div>
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className="process-panel" aria-live="polite">
      <p className="mono-num">Step 0{active + 1} of 05 · then repeat</p><h3>{step.step}</h3><p>{step.body}</p>
    </div>
    <details className="process-static"><summary>Read all five steps</summary><ol>{builderProcess.map(s => <li key={s.step}><strong>{s.step}.</strong> {s.body}</li>)}</ol></details>
    <p className="note">An illustrative summary of familiar principles of engineering and scientific problem-solving. It is not a proprietary or validated method, and it rarely runs in a straight line.</p>
  </div>;
}

/** Expandable professional journey. Uses native details elements, so it works with keyboard and without animation. */
export function JourneyTimeline({ tone = 'light', openFirst = false }: { tone?: 'light' | 'dark'; openFirst?: boolean }) {
  return <ol className={`journey-timeline tone-${tone}`}>{journey.map((j, i) => <li key={j.period} className="reveal">
    <details open={openFirst && i === 0}>
      <summary><span className="mono-num">{j.period}</span><span className="jt-title">{j.title}</span><span className="jt-toggle" aria-hidden="true" /></summary>
      <div className="jt-body">
        {j.photo && <img src={photos[j.photo].src} alt="" width={photos[j.photo].width} height={photos[j.photo].height} loading="lazy" />}
        <div><p className="jt-summary">{j.summary}</p><ul>{j.items.map(t => <li key={t}>{t}</li>)}</ul>{j.reflection && <p className="jt-reflection">{j.reflection}</p>}
          {j.slug ? <Link to="/research/$slug" params={{ slug: j.slug }} className="text-link">{j.linkLabel} <Arrow /></Link> : <Link to={j.to} {...(j.hash ? { hash: j.hash } : {})} className="text-link">{j.linkLabel} <Arrow /></Link>}</div>
      </div>
    </details>
  </li>)}</ol>;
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
  return <button type="button" className="copy-button" onClick={async () => { try { await navigator.clipboard.writeText(text); setCopied(true); } catch { setCopied(false); } }}>{copied ? 'Copied' : label}<span className="sr-only" aria-live="polite">{copied ? `${label}: copied to clipboard` : ''}</span></button>;
}

export function TopicList({ only }: { only?: string[] }) {
  const limit = Boolean(only);
  const list = only ? speakingTopics.filter(t => only.includes(t.title)) : speakingTopics;
  return <ol className="topic-list">{list.map((t, i) => <li key={t.title} className="reveal"><span className="mono-num">T.0{i + 1}</span><div><h3>{t.title}</h3><p className="topic-summary">{t.summary}</p>{!limit && <><p>{t.body}</p><p className="topic-audience"><span className="mono-num">Suitable for</span> {t.audiences}</p></>}</div></li>)}</ol>;
}

export function BioBlock() {
  return <div className="bio-grid">
    <article><div className="bio-head"><p className="eyebrow">Short biography</p><CopyButton text={bios.short} label="Copy short bio" /></div><p>{bios.short}</p></article>
    <article><div className="bio-head"><p className="eyebrow">Extended biography</p><CopyButton text={bios.extended.join('\n\n')} label="Copy extended bio" /></div>{bios.extended.map(b => <p key={b}>{b}</p>)}</article>
  </div>;
}


