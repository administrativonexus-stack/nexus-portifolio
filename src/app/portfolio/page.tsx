import { getProjects } from "@/lib/data";
import PortfolioClient from "./PortfolioClient";

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const projects = await getProjects();
  return <PortfolioClient projects={projects} />;
}
