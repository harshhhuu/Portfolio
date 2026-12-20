import { PROJECTS, getProjectBySlug } from '@/lib/projects';

export function generateStaticParams() {
  return PROJECTS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProjectBySlug((await params).slug);
  if (!project) return {};
  return {
    title: project.title + ' | Harsh Makwana',
    description: project.description,
  };
}

export default function CaseLayout({ children }: { children: React.ReactNode }) {
  return children;
}
