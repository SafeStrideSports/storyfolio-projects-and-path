import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { articles, perspectivesEnabled, publishedArticles } from '@/content/articles';
import { navigation } from '@/content/site';

describe('Unapproved essays stay private', () => {
  it('keeps the Medicine Needs Builders essay as an undated draft', () => {
    const essay = articles.find(a => a.slug === 'medicine-needs-builders');
    expect(essay?.status).toBe('draft');
    expect(essay?.published).toBeUndefined();
    expect(publishedArticles.some(a => a.slug === 'medicine-needs-builders')).toBe(false);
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
