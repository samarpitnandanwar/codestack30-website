import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject } from "@/lib/queries";
import BookmarkButton from "@/components/BookmarkButton";
export const dynamic = "force-dynamic";
export default async function ProjectDetail({ params }: { params: { slug: string } }) {
  const p = await getProject(params.slug);
  if (!p) notFound();
  const files = (Array.isArray(p.files) ? p.files : []) as { name: string; content: string }[];
  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <Link href="/explore" className="font-bold text-neon">← All projects</Link>
      <div className={`mt-4 rounded-3xl bg-gradient-to-br ${p.coverGradient} p-8`}>
        <span className="rounded-full bg-black/40 px-3 py-1 text-xs font-bold">{p.category}</span>
        {p.featured && <span className="ml-2 rounded-full bg-volt px-3 py-1 text-xs font-black text-ink">FLAGSHIP</span>}
        <h1 className="mt-4 text-4xl font-black">{p.title}</h1>
        <p className="mt-2 max-w-2xl text-white/90">{p.description}</p>
        <p className="mt-4 font-mono text-sm">{p.stacks.join(" · ")}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={`/api/projects/${p.slug}/download`} className="rounded-xl bg-volt px-6 py-3 font-black text-ink">⬇ Download ZIP</a>
        {p.demoUrl
          ? <a href={p.demoUrl} target="_blank" className="rounded-xl bg-neon px-6 py-3 font-black text-ink">Open Live Demo ↗</a>
          : <a href="#demo" className="rounded-xl bg-neon px-6 py-3 font-black text-ink">View Demo Below</a>}
        <BookmarkButton slug={p.slug} />
      </div>
      <p className="mt-4 text-sm font-semibold text-slate-400">Difficulty: {p.difficulty} · {p.sizeLabel}</p>
      <section className="glass mt-8 rounded-3xl p-6">
        <h2 className="text-2xl font-black">About this project</h2>
        <p className="mt-3 leading-relaxed text-slate-200">{p.longDescription}</p>
      </section>
      <section id="demo" className="glass mt-6 rounded-3xl p-6">
        <h2 className="text-2xl font-black">Demo preview — files inside the ZIP</h2>
        <div className="mt-4 space-y-4">
          {files.map((f) => (
            <div key={f.name}>
              <p className="font-mono text-sm font-bold text-neon">{f.name}</p>
              <pre className="mt-1 max-h-64 overflow-auto rounded-xl bg-black/50 p-4 text-xs leading-relaxed text-slate-200">{f.content}</pre>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
