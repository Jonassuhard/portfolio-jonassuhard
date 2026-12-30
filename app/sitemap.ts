import type { MetadataRoute } from "next";
import { knowledgePages } from "@/lib/knowledge";
import { projects, siteUrl } from "@/lib/projects";

// Dates relevées dans l'historique Git. Une page reprise depuis a sa propre date ci-dessous.
const defaultLastModified = "2026-08-28";
const projectsLastModified = "2026-12-03";

const routeLastModified = new Map<string, string>([
  ["", "2026-12-30"],
  ["/contact", "2026-08-31"],
  ["/a-propos", "2026-12-03"],
  ["/recruteurs", "2026-12-30"],
  ["/projets", "2026-12-30"],
  ["/projets/job-radar", "2026-12-30"],
  ["/projets/educool-la-herse", "2026-12-30"],
  ["/projets/educool-v2", "2026-12-30"],
  ["/preuves", "2026-12-30"],
  ["/llms.txt", "2026-12-30"]
]);

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/recruteurs",
    "/projets",
    "/competences",
    "/methode",
    "/preuves",
    "/a-propos",
    "/contact",
    "/knowledge",
    "/outils/decodeur-offre-ia"
  ];
  const indexedProjects = projects.filter((project) => !project.noindex);
  const projectRoutes = indexedProjects.map((project) => `/projets/${project.slug}`);
  const knowledgeRoutes = knowledgePages.map((page) => `/knowledge/${page.slug}`);
  const infrastructureRoutes = ["/llms.txt"];
  return [...staticRoutes, ...projectRoutes, ...knowledgeRoutes, ...infrastructureRoutes].map((path) => ({
    url: `${siteUrl}${path === "" ? "/" : path}`,
    lastModified: new Date(routeLastModified.get(path) ?? (path.startsWith("/projets/") ? projectsLastModified : defaultLastModified)),
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path.startsWith("/projets/") ? 0.7 : 0.6
  }));
}
