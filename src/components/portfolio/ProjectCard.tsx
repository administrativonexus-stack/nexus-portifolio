"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/portfolio/${project.slug}`} className="group block">
      <motion.article
        whileHover={{ y: -6 }}
        transition={{ duration: 0.3, ease: "easeOut" as const }}
        className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-cinza"
      >
        {/* Thumbnail */}
        <div className="relative aspect-[16/10] overflow-hidden bg-cinza2">
          {project.thumbnail ? (
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5, ease: "easeOut" as const }}
              className="absolute inset-0"
            >
              <Image
                src={project.thumbnail}
                alt={project.title}
                fill
                className="object-cover object-top"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </motion.div>
          ) : (
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-muted text-xs">Sem imagem</span>
            </div>
          )}

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 bg-gradient-to-t from-preto via-preto/60 to-transparent flex flex-col justify-end p-6"
          >
            <span className="text-xs text-accent font-medium tracking-widest uppercase mb-2">
              {project.category}
            </span>
            <h3 className="font-cormorant text-2xl font-semibold text-branco mb-3">
              {project.title}
            </h3>
            <span className="inline-flex items-center gap-1.5 text-sm text-preto bg-accent px-4 py-1.5 rounded-full font-medium w-fit">
              Ver projeto →
            </span>
          </motion.div>
        </div>

        {/* Card info */}
        <div className="p-5">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className="font-cormorant text-xl font-semibold text-branco leading-tight">
              {project.title}
            </h3>
            <span className="text-[0.7rem] text-muted border border-white/10 px-2.5 py-1 rounded-full whitespace-nowrap">
              {project.category}
            </span>
          </div>
          <p className="text-sm text-muted leading-relaxed line-clamp-2">
            {project.description}
          </p>
        </div>
      </motion.article>
    </Link>
  );
}
