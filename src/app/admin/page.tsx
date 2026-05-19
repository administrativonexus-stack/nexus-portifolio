import Link from "next/link";
import { getProjects } from "@/lib/data";
import AdminLogout from "./AdminLogout";
import AdminProjectRow from "./AdminProjectRow";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const projects = await getProjects();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-5 border-b border-white/10">
        <p className="font-syne font-extrabold text-xl tracking-tight">
          NE<span className="text-[#c8f542]">X</span>US
          <span className="text-xs font-figtree font-normal text-[#888] ml-3 tracking-widest uppercase">
            Admin
          </span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/portfolio"
            target="_blank"
            className="text-xs text-[#888] hover:text-[#f5f2ed] transition-colors"
          >
            Ver portfólio ↗
          </Link>
          <AdminLogout />
        </div>
      </header>

      {/* Main */}
      <main className="px-8 py-10 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-syne font-bold text-2xl mb-1">Projetos</h1>
            <p className="text-sm text-[#888]">{projects.length} projeto{projects.length !== 1 ? "s" : ""} cadastrado{projects.length !== 1 ? "s" : ""}</p>
          </div>
          <Link
            href="/admin/projects/new"
            className="bg-[#c8f542] text-[#0d0d0d] font-syne font-bold px-6 py-2.5 rounded-xl text-sm hover:opacity-90 transition-opacity"
          >
            + Adicionar Projeto
          </Link>
        </div>

        {projects.length === 0 ? (
          <div className="text-center py-20 text-[#888]">
            <p className="text-lg mb-2">Nenhum projeto ainda.</p>
            <Link href="/admin/projects/new" className="text-[#c8f542] hover:underline text-sm">
              Adicionar o primeiro projeto →
            </Link>
          </div>
        ) : (
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/10 text-[#888] text-xs uppercase tracking-widest">
                  <th className="text-left px-6 py-4 w-20">Imagem</th>
                  <th className="text-left px-4 py-4">Título</th>
                  <th className="text-left px-4 py-4 hidden md:table-cell">Categoria</th>
                  <th className="text-right px-6 py-4">Ações</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <AdminProjectRow key={project.slug} project={project} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
