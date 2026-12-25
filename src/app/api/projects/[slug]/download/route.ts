import { getProject } from "@/lib/queries";
import { makeZip } from "@/lib/zip";
export const dynamic = "force-dynamic";
export async function GET(_req: Request, { params }: { params: { slug: string } }) {
  const p = await getProject(params.slug);
  if (!p) return new Response("Project not found", { status: 404 });
  const files = (Array.isArray(p.files) && p.files.length ? p.files : [
    { name: "README.md", content: `# ${p.title}\n\n${p.description}\n` },
  ]) as { name: string; content: string }[];
  const zip = makeZip(files);
  return new Response(new Uint8Array(zip), {
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${p.slug}.zip"`,
    },
  });
}
