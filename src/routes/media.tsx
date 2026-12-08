import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '@/content/site';
import { mediaCategories, SpeakingPage } from '@/components/site/speaking';

// Original Media address kept working for static hosting; its canonical points at /speaking.
export const Route = createFileRoute('/media')({
  validateSearch: (s: Record<string, unknown>): { category?: string | undefined } => ({ category: typeof s['category'] === 'string' ? s['category'] : undefined }),
  head: () => pageHead('Speaking & Media', 'Proposed speaking topics, biographies, interviews and media about Dev Lochan’s work bringing engineering thinking into medicine.', '/speaking'),
  component: Media,
});

function Media() {
  const { category } = Route.useSearch();
  return <SpeakingPage path="/media" active={mediaCategories.find(c => c === category)} />;
}
