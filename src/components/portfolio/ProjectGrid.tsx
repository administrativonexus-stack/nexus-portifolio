"use client";

import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/data/projects";
import ProjectCard from "./ProjectCard";

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
  exit:   { opacity: 0, y: -12, transition: { duration: 0.2 } },
};

interface ProjectGridProps {
  projects: Project[];
  filterKey: string;
}

export default function ProjectGrid({ projects, filterKey }: ProjectGridProps) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={filterKey}
        variants={containerVariants}
        initial="hidden"
        animate="show"
        exit={{ opacity: 0 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((project) => (
          <motion.div key={project.slug} variants={cardVariants}>
            <ProjectCard project={project} />
          </motion.div>
        ))}

        {projects.length === 0 && (
          <motion.p
            variants={cardVariants}
            className="col-span-full text-center text-muted py-20"
          >
            Nenhum projeto nesta categoria ainda.
          </motion.p>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
