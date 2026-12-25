import { NextResponse } from "next/server";
import { getProjects } from "@/lib/queries";
export const dynamic = "force-dynamic";
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const stack = searchParams.get("stack"); const category = searchParams.get("category");
  let projects = await getProjects();
  if (stack) projects = projects.filter((p) => p.stacks.includes(stack));
  if (category) projects = projects.filter((p) => p.category === category);
  return NextResponse.json({ projects: projects.map(({ files, ...rest }) => rest) });
}
