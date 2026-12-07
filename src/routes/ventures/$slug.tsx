import { createFileRoute, notFound } from '@tanstack/react-router';
import { ventures, pageHead } from '@/content/site';
import { ProjectDetail } from '@/components/site/editorial';
export const Route = createFileRoute('/ventures/$slug')({
  loader: ({ params }) => { const project = ventures.find(p => p.slug === params.slug); if (!project) throw notFound(); return project; },
  head: ({ loaderData }) => loaderData ? pageHead(loaderData.title, loaderData.description, `/ventures/${loaderData.slug}`) : { meta: [{ title: 'Ventures — Dev Lochan' }, { name: 'robots', content: 'noindex' }] },
  component: Detail,
});
function Detail() { return <ProjectDetail project={Route.useLoaderData()} kind="ventures" />; }
