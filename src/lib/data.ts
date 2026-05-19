import fs from "fs/promises";
import path from "path";
import type { Project } from "@/data/projects";

const DATA_FILE = path.join(process.cwd(), "data", "projects.json");

export async function getProjects(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Project[];
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug);
}

export async function getAdjacentProjects(slug: string): Promise<{
  prev: Project | null;
  next: Project | null;
}> {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    prev: index > 0 ? projects[index - 1] : null,
    next: index < projects.length - 1 ? projects[index + 1] : null,
  };
}

async function saveProjects(projects: Project[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(projects, null, 2), "utf-8");
}

export async function createProject(project: Project): Promise<void> {
  const projects = await getProjects();
  projects.push(project);
  await saveProjects(projects);
}

export async function updateProject(slug: string, data: Partial<Project>): Promise<void> {
  const projects = await getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) throw new Error(`Project "${slug}" not found`);
  projects[index] = { ...projects[index], ...data };
  await saveProjects(projects);
}

export async function deleteProject(slug: string): Promise<void> {
  const projects = await getProjects();
  const filtered = projects.filter((p) => p.slug !== slug);
  await saveProjects(filtered);

  // Remove uploaded images
  const uploadDir = path.join(process.cwd(), "public", "uploads", slug);
  try {
    await fs.rm(uploadDir, { recursive: true, force: true });
  } catch {
    // dir may not exist — ignore
  }
}
