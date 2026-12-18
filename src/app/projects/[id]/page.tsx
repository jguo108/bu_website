import { ProjectDetailPage } from "@/components/pages/ProjectDetailPage";
import { projectsFor } from "@/lib/projects";

export function generateStaticParams() {
  return projectsFor("zh").map((p) => ({
    id: p.id,
  }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <ProjectDetailPage id={id} />;
}
