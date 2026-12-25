import Link from "next/link";
import type { ProjectRow } from "@/lib/queries";
export default function ProjectCard({ p }: { p: ProjectRow }) {
  return (
    <article className="glass group overflow-hidden rounded-3xl transition hover:-translate-y-1 hover:border-neon/60">
      <div className={`relative h-40 bg-gradient-to-br ${p.coverGradient} p-5`}>
        <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-bold">{p.category}</span>
        {p.featured && <span className="ml-2 rounded-full bg-volt px-3 py-1 text-xs font-black text-ink">FLAGSHIP</span>}
        <div className="absolute bottom-4 left-5 right-5 font-mono text-xs text-white/85">{p.stacks.join(" · ")}</div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-extrabold">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-slate-300">{p.description}</p>
        <p className="mt-3 text-xs font-semibold text-slate-400">{p.difficulty} · {p.sizeLabel}</p>
        <div className="mt-4 flex gap-2">
          <Link href={`/projects/${p.slug}`} className="flex-1 rounded-xl bg-neon px-3 py-2 text-center text-sm font-black text-ink">Live Demo</Link>
          <a href={`/api/projects/${p.slug}/download`} className="flex-1 rounded-xl bg-white/10 px-3 py-2 text-center text-sm font-black hover:bg-white/20">Download ZIP</a>
        </div>
      </div>
    </article>
  );
}
