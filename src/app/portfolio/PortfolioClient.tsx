"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { Project, Category } from "@/data/projects";
import FilterBar from "@/components/portfolio/FilterBar";
import ProjectGrid from "@/components/portfolio/ProjectGrid";
import PortfolioCta from "@/components/portfolio/PortfolioCta";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: "easeOut" as const, delay },
});

export default function PortfolioClient({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const filtered =
    activeFilter === "Todos"
      ? projects
      : projects.filter((p) => p.category === (activeFilter as Category));

  return (
    <main className="relative min-h-screen">
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-40 pb-20 px-[5vw]">
        <div
          className="absolute pointer-events-none"
          style={{
            width: 700, height: 700, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,245,66,0.10) 0%, transparent 70%)",
            top: -150, right: -150,
          }}
        />
        <div
          className="absolute pointer-events-none"
          style={{
            width: 400, height: 400, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(66,245,197,0.07) 0%, transparent 70%)",
            bottom: 0, left: -80,
          }}
        />

        <div className="relative max-w-4xl">
          <motion.div
            {...fadeUp(0)}
            className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.12em] uppercase text-accent border border-accent/30 px-4 py-1.5 rounded-full mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Nosso trabalho
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            className="font-cormorant font-semibold text-branco leading-none tracking-tight mb-5"
            style={{ fontSize: "clamp(3.5rem, 7vw, 6.5rem)" }}
          >
            Projetos que<br />
            <em className="not-italic text-accent">elevam marcas.</em>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="text-muted font-light max-w-lg leading-relaxed"
            style={{ fontSize: "clamp(1rem, 1.5vw, 1.2rem)" }}
          >
            Cada entrega é pensada para posicionar sua marca acima da concorrência — com design premium e foco total em resultado.
          </motion.p>
        </div>
      </section>

      {/* ── FILTER BAR ────────────────────────────────────────────── */}
      <section className="px-[5vw] py-10 border-t border-white/[0.06]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <FilterBar active={activeFilter} onChange={setActiveFilter} />
        </motion.div>
      </section>

      {/* ── PROJECT GRID ──────────────────────────────────────────── */}
      <section className="px-[5vw] pb-20">
        <ProjectGrid projects={filtered} filterKey={activeFilter} />
      </section>

      <PortfolioCta />
    </main>
  );
}
