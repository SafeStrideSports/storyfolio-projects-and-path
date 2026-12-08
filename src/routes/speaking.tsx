import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content/site';
import { mediaCategories, SpeakingPage } from '@/components/site/speaking';

export const Route = createFileRoute('/speaking')({
  validateSearch: (s: Record<string, unknown>): { category?: string | undefined } => ({ category: typeof s['category'] === 'string' ? s['category'] : undefined }),
  head: () => pageHead('Speaking & Media', 'Proposed speaking topics, biographies, interviews and media about Dev Lochan’s work bringing engineering thinking into medicine.', '/speaking'),
  component: Speaking,
});

function Speaking() {
  const { category } = Route.useSearch();
  return <SpeakingPage path="/speaking" active={mediaCategories.find(c => c === category)} />;
}
