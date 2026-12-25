import Link from "next/link";
import { getProjects } from "@/lib/queries";
import ProjectCard from "@/components/ProjectCard";
export const dynamic = "force-dynamic";
export default async function Explore({ searchParams }: { searchParams: { stack?: string; category?: string; q?: string } }) {
  const projects = await getProjects();
  const stacks = Array.from(new Set(projects.flatMap((p) => p.stacks))).sort();
  const categories = Array.from(new Set(projects.map((p) => p.category))).sort();
  const q = (searchParams.q ?? "").toLowerCase();
  const filtered = projects.filter((p) =>
    (!searchParams.stack || p.stacks.includes(searchParams.stack)) &&
    (!searchParams.category || p.category === searchParams.category) &&
    (!q || `${p.title} ${p.description} ${p.stacks.join(" ")}`.toLowerCase().includes(q)));
  const chip = (active: boolean) => `rounded-full px-3.5 py-1.5 text-sm font-bold ${active ? "bg-volt text-ink" : "bg-white/10 hover:bg-white/20"}`;
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-4xl font-black">Explore <span className="grad-text">Projects</span></h1>
      <p className="mt-2 text-slate-300">Filter by stack or category. Every project has a live demo page and a Download ZIP with real source code. Two new projects are added daily.</p>
      <form className="mt-6 flex gap-2" action="/explore">
        <input name="q" defaultValue={searchParams.q ?? ""} placeholder="Search projects, stacks, ML, React…" className="w-full max-w-md rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 outline-none focus:border-neon" />
        <button className="rounded-xl bg-neon px-5 font-black text-ink">Search</button>
      </form>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/explore" className={chip(!searchParams.stack && !searchParams.category)}>All</Link>
        {categories.map((c) => <Link key={c} href={`/explore?category=${encodeURIComponent(c)}`} className={chip(searchParams.category === c)}>{c}</Link>)}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        {stacks.map((s) => <Link key={s} href={`/explore?stack=${encodeURIComponent(s)}`} className={chip(searchParams.stack === s)}>{s}</Link>)}
      </div>
      <p className="mt-6 text-sm font-semibold text-slate-400">{filtered.length} project(s) found</p>
      <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => <ProjectCard key={p.slug} p={p} />)}
      </div>
      {filtered.length === 0 && <p className="mt-10 text-slate-300">No projects match yet — try another stack, or ask the <Link href="/ai" className="font-bold text-neon">AI Assistant</Link>.</p>}
    </div>
  );
}
