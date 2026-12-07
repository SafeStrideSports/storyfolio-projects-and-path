import { createFileRoute, notFound } from '@tanstack/react-router';
import { research, pageHead } from '@/content/site';
import { ProjectDetail } from '@/components/site/editorial';
export const Route = createFileRoute('/research/$slug')({
  loader: ({ params }) => { const project = research.find(p => p.slug === params.slug); if (!project) throw notFound(); return project; },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.description, `/research/${loaderData.slug}`) : { meta: [{ title: 'Research — Dev Lochan' }, { name: 'robots', content: 'noindex' }] },
  component: Detail,
});
function Detail() { return <ProjectDetail project={Route.useLoaderData()} kind="research" />; }
