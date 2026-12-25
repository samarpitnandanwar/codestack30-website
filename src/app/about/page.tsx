import { YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/catalog";
export default function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-black">About <span className="grad-text">CodeStack 30</span></h1>
      <div className="glass mt-8 space-y-4 rounded-3xl p-7 leading-relaxed text-slate-200">
        <p><b>Who we are:</b> CodeStack 30 is a daily learning brand for engineering students and IT professionals, created by Samarpit Nandanwar, a Hyderabad-based software engineer.</p>
        <p><b>What we do:</b> Every day at 7 AM and 7 PM IST we publish one 30-second animated video and one real downloadable project, covering a 430+ technology roadmap — languages, frontend, backend, databases, DevOps, cloud, AI/ML, data, cybersecurity, system design and more.</p>
        <p><b>Our promise:</b> One stack. 30 seconds. Every day. Small daily steps that build a serious developer career.</p>
        <p className="flex gap-3 pt-2">
          <a href={YOUTUBE_URL} target="_blank" className="rounded-xl bg-red-600 px-5 py-2.5 font-black">YouTube @CodeStack30</a>
          <a href={INSTAGRAM_URL} target="_blank" className="rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 px-5 py-2.5 font-black">Instagram @codestack30.daily</a>
        </p>
      </div>
    </div>
  );
}
