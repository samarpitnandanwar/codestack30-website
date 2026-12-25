import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ProjectCard from "@/components/ProjectCard";
import SignOutButton from "@/components/SignOutButton";
export const dynamic = "force-dynamic";
export default async function Dashboard() {
  const session = await getServerSession(authOptions).catch(() => null);
  if (!session?.user?.email) redirect("/login");
  let bookmarks: { project: never }[] = [];
  try {
    bookmarks = await prisma.bookmark.findMany({
      where: { user: { email: session.user.email } },
      include: { project: true }, orderBy: { createdAt: "desc" },
    }) as never[];
  } catch {}
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-4xl font-black">Your Dashboard</h1><p className="mt-1 text-slate-300">Signed in as {session.user.email}</p></div>
        <SignOutButton />
      </div>
      <h2 className="mt-10 text-2xl font-black">★ Bookmarked projects</h2>
      {bookmarks.length === 0
        ? <p className="mt-4 text-slate-300">No bookmarks yet. <Link href="/explore" className="font-bold text-neon">Explore projects →</Link></p>
        : <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{bookmarks.map((b, i) => <ProjectCard key={i} p={b.project} />)}</div>}
    </div>
  );
}
