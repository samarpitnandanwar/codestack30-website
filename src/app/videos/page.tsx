import { getVideos } from "@/lib/queries";
import { YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/catalog";
export const dynamic = "force-dynamic";
function embedId(url: string) { const m = url.match(/shorts\/([A-Za-z0-9_-]+)/); return m?.[1]; }
export default async function Videos() {
  const videos = await getVideos();
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-4xl font-black">Shorts &amp; <span className="grad-text">Reels</span></h1>
      <p className="mt-2 text-slate-300">Two videos daily — 7 AM learning, 7 PM interactive quiz. Follow on <a className="font-bold text-neon" href={YOUTUBE_URL} target="_blank">YouTube</a> and <a className="font-bold text-neon" href={INSTAGRAM_URL} target="_blank">Instagram</a>.</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <article key={v.youtubeUrl} className="glass overflow-hidden rounded-3xl">
            {embedId(v.youtubeUrl) && (
              <iframe className="aspect-[9/16] w-full" src={`https://www.youtube.com/embed/${embedId(v.youtubeUrl)}`} title={v.title} allow="accelerometer; autoplay; encrypted-media; picture-in-picture" allowFullScreen />
            )}
            <div className="p-5">
              <p className="text-xs font-bold text-volt">{v.slot} IST · {v.topic}</p>
              <h3 className="mt-1 font-extrabold">{v.title}</h3>
              <div className="mt-3 flex gap-2">
                <a href={v.youtubeUrl} target="_blank" className="rounded-xl bg-red-600 px-4 py-2 text-sm font-black">YouTube</a>
                {v.instagramUrl && <a href={v.instagramUrl} target="_blank" className="rounded-xl bg-white/10 px-4 py-2 text-sm font-black">Instagram Reel</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
