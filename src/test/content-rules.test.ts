import { describe, expect, it } from 'vitest';
import { cv, journey, research } from '@/content/site';
import publicCv from '@/content/public-cv.json';

describe('Confirmed laboratory period', () => {
  it('ends the Brown/Ravnic experience in 2025 on all professional records', () => {
    expect(research.find(p => p.slug === 'regenerative-medicine')?.period).toBe('November 2021–2025');
    expect(cv.flatMap(s => s.entries).find(e => e.org.includes('Brown'))?.period).toBe('November 2021–2025');
    expect(journey.flatMap(j => j.items).find(i => i.includes('Brown'))).toContain('November 2021–2025');
    expect(publicCv.sections.flatMap(s => s.entries).find(e => e.title.includes('Brown'))?.context).toBe('Penn State | November 2021–2025');
  });
});
