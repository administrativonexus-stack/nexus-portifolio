import { notFound } from "next/navigation";
import { getProjectBySlug, getAdjacentProjects } from "@/lib/data";
import type { Metadata } from "next";
import ProjectDetailClient from "./ProjectDetailClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Nexus Portfolio`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = await getAdjacentProjects(slug);
  return <ProjectDetailClient project={project} prev={prev} next={next} />;
}
