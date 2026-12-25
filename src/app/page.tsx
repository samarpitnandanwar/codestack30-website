import Link from "next/link";
import { getProjects, getVideos } from "@/lib/queries";
import ProjectCard from "@/components/ProjectCard";
import { YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/catalog";
export const dynamic = "force-dynamic";
const CHIPS = ["HTML5","CSS3","JavaScript","TypeScript","Python","React","Next.js","Node.js","Prisma","PostgreSQL","Machine Learning","Docker","AWS","System Design","Cybersecurity","Data Engineering"];
export default async function Home() {
  const [projects, videos] = await Promise.all([getProjects(), getVideos()]);
  return (
    <div>
      <section className="relative overflow-hidden px-4 py-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,.25),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(251,113,133,.22),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(250,204,21,.18),transparent_45%)]" />
        <div className="relative mx-auto max-w-4xl animate-rise">
          <p className="font-mono text-sm tracking-widest text-neon">FOR ENGINEERING STUDENTS + IT PROFESSIONALS</p>
          <h1 className="mt-4 text-5xl font-black leading-tight md:text-7xl">One stack.<br /><span className="grad-text">30 seconds. Every day.</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">We are CodeStack 30. Every day at 7 AM and 7 PM we publish a 30-second video and a real, downloadable project — from HTML to Machine Learning, across 430+ technologies.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/explore" className="rounded-full bg-volt px-8 py-3.5 text-lg font-black text-ink shadow-lg shadow-volt/30 transition hover:scale-105">Explore Projects →</Link>
            <a href={YOUTUBE_URL} target="_blank" className="rounded-full bg-red-600 px-6 py-3.5 font-black">▶ YouTube</a>
            <a href={INSTAGRAM_URL} target="_blank" className="rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 px-6 py-3.5 font-black">Instagram</a>
          </div>
          <div className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-3 md:grid-cols-4">
            {[["430+","Technologies"],["2","Videos / day"],["2","Projects / day"],["30s","Every video"]].map(([n,l]) => (
              <div key={l} className="glass rounded-2xl p-4"><div className="text-3xl font-black text-neon">{n}</div><div className="text-xs font-semibold text-slate-300">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="relative mt-14 overflow-hidden">
          <div className="flex w-max animate-marquee gap-3">
            {[...CHIPS, ...CHIPS].map((c, i) => <span key={i} className="glass rounded-full px-4 py-2 font-mono text-sm">{c}</span>)}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-3xl font-black">Who we are · What we do</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[["🎬 Daily 30-second videos","One technology, one idea, zero fluff — on YouTube Shorts and Instagram Reels, morning learning + evening interactive quiz."],
            ["🛠️ Real downloadable projects","Unique projects with live demos and ZIP downloads — from starter kits to flagship ML and full-stack platforms."],
            ["🤖 AI project guide","Tell our AI assistant your goal and level; it recommends the right project and learning path from the catalogue."]]
            .map(([t,d]) => <div key={t} className="glass rounded-3xl p-6"><h3 className="font-extrabold">{t}</h3><p className="mt-2 text-sm text-slate-300">{d}</p></div>)}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex items-end justify-between"><h2 className="text-3xl font-black">Flagship + latest projects</h2><Link href="/explore" className="font-bold text-neon">View all →</Link></div>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{projects.slice(0,6).map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <h2 className="text-3xl font-black">Latest Shorts &amp; Reels</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {videos.slice(0,3).map((v) => (
            <div key={v.youtubeUrl} className="glass rounded-3xl p-5">
              <p className="text-xs font-bold text-volt">{v.slot} IST · {v.topic}</p>
              <h3 className="mt-1 font-extrabold">{v.title}</h3>
              <div className="mt-4 flex gap-2">
                <a href={v.youtubeUrl} target="_blank" className="rounded-xl bg-red-600 px-4 py-2 text-sm font-black">Watch Short</a>
                {v.instagramUrl && <a href={v.instagramUrl} target="_blank" className="rounded-xl bg-white/10 px-4 py-2 text-sm font-black">Watch Reel</a>}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
