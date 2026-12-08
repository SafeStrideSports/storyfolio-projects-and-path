import { createFileRoute } from '@tanstack/react-router';
import { pageHead, stemProgram } from '@/content/site';
import { ProjectDetail } from '@/components/site/editorial';
export const Route = createFileRoute('/work_/stem-education')({
  head: () => pageHead('STEM Education & Mentorship', stemProgram.description, '/work/stem-education'),
  component: () => <ProjectDetail project={stemProgram} />,
});
