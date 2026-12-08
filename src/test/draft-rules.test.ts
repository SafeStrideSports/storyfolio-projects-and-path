import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { articles, perspectivesEnabled, publishedArticles } from '@/content/articles';
import { navigation } from '@/content/site';

const draft = JSON.parse(readFileSync('content-drafts/medicine-needs-builders.json', 'utf8')) as { status: string; published?: string; sections: { paragraphs: string[] }[] };
const srcFiles = (dir: string): string[] => readdirSync(dir).flatMap(f => { const p = join(dir, f); return statSync(p).isDirectory() ? srcFiles(p) : [p]; });

describe('Unapproved essays stay private', () => {
  it('keeps the Medicine Needs Builders essay as an undated draft outside the app source', () => {
    expect(draft.status).toBe('draft');
    expect(draft.published).toBeUndefined();
    expect(articles.some(a => a.slug === 'medicine-needs-builders')).toBe(false);
  });
  it('never bundles draft text: no source file imports or quotes it', () => {
    const opening = draft.sections[0]!.paragraphs[1]!;
    for (const f of srcFiles('src')) {
      const text = readFileSync(f, 'utf8');
      expect(/(from|import\()\s*['"][^'"]*content-drafts/.test(text), f).toBe(false);
      expect(text.includes(opening), f).toBe(false);
    }
  });
  it('hides Perspectives from navigation and the sitemap while nothing is published', () => {
    expect(perspectivesEnabled).toBe(publishedArticles.length > 0);
    if (!perspectivesEnabled) {
      expect(navigation.map(n => n.label as string)).not.toContain('Perspectives');
      expect(readFileSync('public/sitemap.xml', 'utf8')).not.toContain('perspectives');
      expect(readFileSync('vite.config.ts', 'utf8')).not.toContain('perspectives');
    }
  });
});
