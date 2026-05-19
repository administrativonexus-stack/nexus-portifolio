"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Project } from "@/data/projects";

export default function AdminProjectRow({ project }: { project: Project }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting]     = useState(false);

  async function handleDelete() {
    setDeleting(true);
    await fetch(`/api/admin/projects/${project.slug}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <tr className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
      {/* Thumbnail */}
      <td className="px-6 py-4">
        {project.thumbnail ? (
          <div className="relative w-16 h-10 rounded-lg overflow-hidden bg-[#2a2a2a]">
            <Image
              src={project.thumbnail}
              alt={project.title}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
        ) : (
          <div className="w-16 h-10 rounded-lg bg-[#2a2a2a] flex items-center justify-center text-[#888] text-xs">
            —
          </div>
        )}
      </td>

      {/* Title */}
      <td className="px-4 py-4">
        <p className="font-medium text-[#f5f2ed]">{project.title}</p>
        <p className="text-xs text-[#888] mt-0.5">{project.slug}</p>
      </td>

      {/* Category */}
      <td className="px-4 py-4 hidden md:table-cell">
        <span className="text-xs border border-white/10 text-[#888] px-2.5 py-1 rounded-full">
          {project.category}
        </span>
      </td>

      {/* Actions */}
      <td className="px-6 py-4 text-right">
        {confirming ? (
          <div className="flex items-center justify-end gap-2">
            <span className="text-xs text-[#888]">Confirmar?</span>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="text-xs text-red-400 hover:text-red-300 font-medium disabled:opacity-50"
            >
              {deleting ? "Excluindo..." : "Sim, excluir"}
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="text-xs text-[#888] hover:text-[#f5f2ed]"
            >
              Cancelar
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-end gap-4">
            <Link
              href={`/admin/projects/${project.slug}/edit`}
              className="text-xs text-[#888] hover:text-[#c8f542] transition-colors"
            >
              Editar
            </Link>
            <button
              onClick={() => setConfirming(true)}
              className="text-xs text-[#888] hover:text-red-400 transition-colors"
            >
              Excluir
            </button>
          </div>
        )}
      </td>
    </tr>
  );
}
