"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Project } from "@/data/projects";

const WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER ?? "5537997796420";
const WA_MSG    = process.env.NEXT_PUBLIC_WA_MSG_CONTRATAR ?? "Quero contratar um serviço da Nexus!";
const waHref    = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(WA_MSG)}`;

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: "easeOut" as const, delay }}
    >
      {children}
    </motion.div>
  );
}

function ProjectImage({
  src,
  alt,
  className = "",
  aspectRatio = "16/9",
}: {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
}) {
  if (!src) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-white/[0.07] bg-cinza flex items-center justify-center ${className}`}
        style={{ aspectRatio }}
      >
        <span className="text-muted text-sm">Imagem não adicionada</span>
      </div>
    );
  }
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/[0.07] ${className}`}
      style={{ aspectRatio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, 90vw"
      />
    </div>
  );
}

interface Props {
  project: Project;
  prev: Project | null;
  next: Project | null;
}

export default function ProjectDetailClient({ project, prev, next }: Props) {
  return (
    <main className="min-h-screen">

      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-36 pb-0 px-[5vw]">
        <div
          className="absolute pointer-events-none"
          style={{
            width: 600, height: 600, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,245,66,0.10) 0%, transparent 70%)",
            top: -100, right: -100,
          }}
        />

        <motion.nav
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-xs text-muted mb-8"
        >
          <Link href="/" className="hover:text-branco transition-colors">Home</Link>
          <span>/</span>
          <Link href="/portfolio" className="hover:text-branco transition-colors">Portfólio</Link>
          <span>/</span>
          <span className="text-branco">{project.title}</span>
        </motion.nav>

        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-block text-xs font-medium tracking-widest uppercase text-accent border border-accent/30 px-4 py-1.5 rounded-full mb-6"
        >
          {project.category}
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" as const }}
          className="font-cormorant font-semibold text-branco leading-none tracking-tight mb-6 max-w-3xl"
          style={{ fontSize: "clamp(3rem, 7vw, 6rem)" }}
        >
          {project.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-muted font-light max-w-lg leading-relaxed mb-12"
          style={{ fontSize: "clamp(1rem, 1.5vw, 1.15rem)" }}
        >
          {project.description}
        </motion.p>

        {/* Hero image */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" as const }}
        >
          <ProjectImage
            src={project.heroImage}
            alt={`Preview de ${project.title}`}
            aspectRatio="16/9"
            className="w-full rounded-t-2xl rounded-b-none"
          />
        </motion.div>
      </section>

      {/* ── PROJECT OVERVIEW ──────────────────────────────────────── */}
      <section className="px-[5vw] py-24">
        <FadeInSection>
          <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-4">Visão geral</p>
        </FadeInSection>

        <div className="grid md:grid-cols-2 gap-12 mt-4">
          <div className="space-y-8">
            <FadeInSection delay={0.05}>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted mb-2">Cliente / Segmento</p>
                <p className="text-branco font-light text-lg leading-relaxed">{project.client}</p>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.1}>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted mb-2">Objetivo</p>
                <p className="text-branco font-light text-lg leading-relaxed">{project.objective}</p>
              </div>
            </FadeInSection>
          </div>
          <div className="space-y-8">
            <FadeInSection delay={0.15}>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted mb-2">Desafio</p>
                <p className="text-branco font-light text-lg leading-relaxed">{project.challenge}</p>
              </div>
            </FadeInSection>
            <FadeInSection delay={0.2}>
              <div>
                <p className="text-xs tracking-widest uppercase text-muted mb-2">Solução</p>
                <p className="text-branco font-light text-lg leading-relaxed">{project.solution}</p>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ── VISUAL SHOWCASE ───────────────────────────────────────── */}
      {(project.heroImage || project.gallery.length > 0) && (
        <section className="px-[5vw] pb-24">
          <FadeInSection>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-8">Showcase visual</p>
          </FadeInSection>

          <FadeInSection delay={0.05}>
            <ProjectImage
              src={project.heroImage}
              alt={`${project.title} — desktop`}
              aspectRatio="16/9"
              className="w-full mb-6"
            />
          </FadeInSection>

          {project.gallery.filter(Boolean).length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.gallery.filter(Boolean).map((src, i) => (
                <FadeInSection key={i} delay={0.1 + i * 0.1}>
                  <ProjectImage
                    src={src}
                    alt={`${project.title} — detalhe ${i + 1}`}
                    aspectRatio="4/3"
                  />
                </FadeInSection>
              ))}
            </div>
          )}
        </section>
      )}

      {/* ── RESULTS ───────────────────────────────────────────────── */}
      {project.results.length > 0 && (
        <section className="px-[5vw] py-20 border-t border-white/[0.06]">
          <FadeInSection>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-4">Resultados</p>
            <h2
              className="font-cormorant font-semibold text-branco leading-tight tracking-tight mb-12 max-w-lg"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              Impacto <em className="not-italic text-accent">mensurável</em>
            </h2>
          </FadeInSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {project.results.map((r, i) => (
              <FadeInSection key={r.label} delay={i * 0.08}>
                <div className="bg-cinza border border-white/[0.07] rounded-2xl p-6 text-center hover:border-accent/30 transition-colors">
                  <p
                    className="font-bebas text-accent leading-none mb-2"
                    style={{ fontSize: "clamp(2.5rem, 5vw, 3.5rem)", letterSpacing: "0.04em" }}
                  >
                    {r.value}
                  </p>
                  <p className="text-xs text-muted leading-snug">{r.label}</p>
                </div>
              </FadeInSection>
            ))}
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────── */}
      <section className="px-[5vw] py-20 text-center border-t border-white/[0.06]">
        <FadeInSection>
          <p className="text-xs tracking-widest uppercase text-muted mb-4">Quer resultados assim?</p>
          <h2
            className="font-cormorant font-semibold text-branco leading-tight tracking-tight mb-8 mx-auto"
            style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", maxWidth: 560 }}
          >
            Seu projeto pode ser<br />
            <em className="not-italic text-accent">o próximo.</em>
          </h2>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-bebas text-xl tracking-widest text-preto bg-accent px-12 py-4 rounded-full hover:-translate-y-1 hover:opacity-90 transition-all duration-200"
            style={{ boxShadow: "0 0 30px rgba(200,245,66,0.25)" }}
          >
            FALAR COM A NEXUS
          </a>
        </FadeInSection>
      </section>

      {/* ── NAVEGAÇÃO ─────────────────────────────────────────────── */}
      {(prev || next) && (
        <section className="px-[5vw] py-16 border-t border-white/[0.06]">
          <FadeInSection>
            <p className="text-xs font-medium tracking-[0.15em] uppercase text-muted mb-8">Mais projetos</p>
          </FadeInSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {prev && (
              <FadeInSection delay={0.05}>
                <Link href={`/portfolio/${prev.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-cinza hover:border-accent/30 transition-colors">
                    {prev.thumbnail && (
                      <div className="relative aspect-[16/7] overflow-hidden">
                        <Image
                          src={prev.thumbnail}
                          alt={prev.title}
                          fill
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 45vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-preto via-preto/40 to-transparent" />
                      </div>
                    )}
                    <div className="p-5">
                      <p className="text-xs text-muted mb-1">← Anterior</p>
                      <p className="font-cormorant text-xl font-semibold text-branco">{prev.title}</p>
                    </div>
                  </div>
                </Link>
              </FadeInSection>
            )}
            {next && (
              <FadeInSection delay={0.1}>
                <Link href={`/portfolio/${next.slug}`} className="group block">
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-cinza hover:border-accent/30 transition-colors">
                    {next.thumbnail && (
                      <div className="relative aspect-[16/7] overflow-hidden">
                        <Image
                          src={next.thumbnail}
                          alt={next.title}
                          fill
                          className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          sizes="(max-width: 768px) 100vw, 45vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-preto via-preto/40 to-transparent" />
                      </div>
                    )}
                    <div className="p-5 text-right">
                      <p className="text-xs text-muted mb-1">Próximo →</p>
                      <p className="font-cormorant text-xl font-semibold text-branco">{next.title}</p>
                    </div>
                  </div>
                </Link>
              </FadeInSection>
            )}
          </div>
        </section>
      )}
    </main>
  );
}
