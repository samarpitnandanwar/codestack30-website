import { prisma } from "./prisma";
import { PROJECTS, VIDEOS } from "./catalog";

// Pages render from the database; before the DB is connected/seeded they fall back
// to the built-in catalogue so the site never looks broken.
export async function getProjects() {
  try {
    const rows = await prisma.project.findMany({ orderBy: [{ featured: "desc" }, { createdAt: "desc" }] });
    if (rows.length) return rows;
  } catch {}
  return PROJECTS.map((p, i) => ({ ...p, id: `seed-${i}`, demoUrl: null, repoUrl: null, createdAt: new Date() }));
}
export async function getProject(slug: string) {
  const all = await getProjects();
  return all.find((p) => p.slug === slug) ?? null;
}
export async function getVideos() {
  try {
    const rows = await prisma.video.findMany({ orderBy: { publishedAt: "desc" } });
    if (rows.length) return rows;
  } catch {}
  return VIDEOS.map((v, i) => ({ ...v, id: `seed-v-${i}`, publishedAt: new Date() }));
}
export type ProjectRow = Awaited<ReturnType<typeof getProjects>>[number];
