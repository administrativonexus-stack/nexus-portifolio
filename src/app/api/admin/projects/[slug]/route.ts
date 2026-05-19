import { NextRequest, NextResponse } from "next/server";
import { getProjectBySlug, updateProject, deleteProject } from "@/lib/data";

interface Params {
  params: Promise<{ slug: string }>;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(project);
}

export async function PUT(request: NextRequest, { params }: Params) {
  const { slug } = await params;
  const body = await request.json();
  await updateProject(slug, body);
  return NextResponse.json({ success: true });
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const { slug } = await params;
  await deleteProject(slug);
  return NextResponse.json({ success: true });
}
