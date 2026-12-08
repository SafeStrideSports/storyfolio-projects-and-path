// Perspectives content. Only entries with status 'published' reach navigation, routes, prerendering and the sitemap.
export type ArticleSection = { heading?: string; paragraphs: string[] };
export type Article = {
  slug: string; title: string; subtitle: string; description: string; author: string;
  status: 'draft' | 'published'; published?: string; revised?: string; topics: string[];
  image?: string; sources: { label: string; url: string }[]; related: string[]; sections: ArticleSection[];
};

// Approved, published essays only. Unapproved drafts live in /content-drafts (outside src) so they never
// enter the production bundle, static files, metadata or the sitemap. Add an entry here only after approval.
export const articles: Article[] = [];

export const publishedArticles = articles.filter(a => a.status === 'published');
export const perspectivesEnabled = publishedArticles.length > 0;

export function readingMinutes(article: Article) {
  const words = article.sections.flatMap(s => s.paragraphs).join(' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
