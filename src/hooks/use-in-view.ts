import { useEffect, useRef, useState } from 'react';

/**
 * Progressive entrance state. Server HTML and no-JS visitors get the finished state ('static').
 * After mount, an element still below the fold becomes 'pending' and then 'in' when it scrolls into view.
 * Reduced-motion visitors and browsers without IntersectionObserver stay 'static'.
 */
export function useEntrance<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<'static' | 'pending' | 'in'>('static');
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return;
    setState('pending');
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setState('in'); io.disconnect(); } }, { threshold });
    io.observe(el);
    const safety = setTimeout(() => setState(s => (s === 'pending' ? 'static' : s)), 15000);
    return () => { io.disconnect(); clearTimeout(safety); };
  }, [threshold]);
  return [ref, state] as const;
}

/** Index of the item currently crossing the middle of the viewport. */
export function useActiveIndex(count: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset['index']));
    }, { rootMargin: '-45% 0px -45% 0px' });
    refs.current.slice(0, count).forEach(el => el && io.observe(el));
    return () => io.disconnect();
  }, [count]);
  return [refs, active] as const;
}
