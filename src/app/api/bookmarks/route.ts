import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
export const dynamic = "force-dynamic";
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const bookmarks = await prisma.bookmark.findMany({ where: { user: { email: session.user.email } }, include: { project: true } });
  return NextResponse.json({ bookmarks });
}
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: "Login required" }, { status: 401 });
  const { slug } = await req.json().catch(() => ({}));
  const [user, project] = await Promise.all([
    prisma.user.findUnique({ where: { email: session.user.email } }),
    prisma.project.findUnique({ where: { slug: String(slug) } }),
  ]);
  if (!user || !project) return NextResponse.json({ error: "User or project not found (seed the database first)" }, { status: 404 });
  const bookmark = await prisma.bookmark.upsert({
    where: { userId_projectId: { userId: user.id, projectId: project.id } },
    update: {}, create: { userId: user.id, projectId: project.id },
  });
  return NextResponse.json({ bookmark }, { status: 201 });
}
