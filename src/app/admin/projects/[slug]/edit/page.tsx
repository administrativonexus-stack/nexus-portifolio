import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/data";
import ProjectForm from "@/app/admin/ProjectForm";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen">
      <header className="flex items-center gap-4 px-8 py-5 border-b border-white/10">
        <Link href="/admin" className="text-[#888] hover:text-[#f5f2ed] transition-colors text-sm">
          ← Voltar
        </Link>
        <h1 className="font-syne font-bold text-lg">Editar: {project.title}</h1>
      </header>

      <main className="px-8 py-10 max-w-3xl mx-auto">
        <ProjectForm mode="edit" initial={project} />
      </main>
    </div>
  );
}
