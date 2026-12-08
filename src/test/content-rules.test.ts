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

import { publicMetrics, stemMetrics, currentRoles } from '@/content/site';
import { bios } from '@/content/brand';

describe('Unconfirmed résumé figures stay private', () => {
  it('publishes no STEM impact figure until it is verified', () => {
    expect(stemMetrics.every(m => !m.verified)).toBe(true);
    expect(publicMetrics()).toEqual([]);
    expect(publicMetrics([{ label: 'x', value: '5', verified: true, note: '' }])).toHaveLength(1);
  });
});

describe('Official ISEF wording', () => {
  it('uses "Second Award in Biomedical Engineering" in bios, never second place', () => {
    const text = [bios.short, ...bios.extended].join(' ');
    expect(text).not.toMatch(/second[- ]place/i);
    expect(text).toContain('Second Award in Biomedical Engineering');
  });
  it('uses the precise credibility strip wording', () => {
    const r = currentRoles.find(x => x.title === 'Inventor & Biomedical Researcher');
    expect(`${r?.org} · ${r?.note}`).toBe('Three-time ISEF finalist · Biomedical research at Penn State');
  });
});
