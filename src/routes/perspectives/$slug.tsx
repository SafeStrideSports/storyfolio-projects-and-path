import { createFileRoute, notFound } from '@tanstack/react-router';
import { publishedArticles } from '@/content/articles';
import { pageHead } from '@/content/site';
import { ArticleView } from '@/components/site/article';

export const Route = createFileRoute('/perspectives/$slug')({
  // Drafts are never routable: only published entries resolve.
  loader: ({ params }) => { const article = publishedArticles.find(a => a.slug === params.slug); if (!article) throw notFound(); return article; },
  head: ({ loaderData }) => loaderData ? { ...pageHead(loaderData.title, loaderData.description, `/perspectives/${loaderData.slug}`, 'article'), scripts: [{ type: 'application/ld+json', children: JSON.stringify({ '@context': 'https://schema.org', '@type': 'Article', headline: loaderData.title, author: { '@type': 'Person', name: loaderData.author }, datePublished: loaderData.published, dateModified: loaderData.revised ?? loaderData.published }) }] } : { meta: [{ title: 'Not found | Dev Lochan' }, { name: 'robots', content: 'noindex' }] },
  component: ArticlePage,
  errorComponent: () => <div className="wrap page-section"><p>This article could not be loaded.</p></div>,
  notFoundComponent: () => <div className="wrap page-section"><h1>Article not found</h1></div>,
});

function ArticlePage() {
  return <ArticleView article={Route.useLoaderData()} />;
}
