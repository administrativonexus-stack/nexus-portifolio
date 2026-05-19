import { NextRequest, NextResponse } from "next/server";
import { getProjects, createProject } from "@/lib/data";
import type { Project } from "@/data/projects";

export async function GET() {
  const projects = await getProjects();
  return NextResponse.json(projects);
}

export async function POST(request: NextRequest) {
  const body = (await request.json()) as Project;

  if (!body.slug || !body.title || !body.category) {
    return NextResponse.json({ error: "Campos obrigatórios faltando." }, { status: 400 });
  }

  // Ensure slug is URL-safe
  body.slug = body.slug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const existing = await getProjects();
  if (existing.some((p) => p.slug === body.slug)) {
    return NextResponse.json({ error: "Já existe um projeto com esse slug." }, { status: 409 });
  }

  await createProject(body);
  return NextResponse.json({ success: true, slug: body.slug }, { status: 201 });
}
