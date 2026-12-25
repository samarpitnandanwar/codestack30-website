import Link from "next/link";
import { YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/catalog";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10 text-center text-sm text-slate-400">
      <p className="text-base font-black text-white">CodeStack <span className="text-volt">30</span></p>
      <p className="mt-1">One stack. 30 seconds. Every day. · 2 videos + 2 projects daily, 7 AM &amp; 7 PM IST</p>
      <p className="mt-4 flex justify-center gap-5 font-semibold">
        <a className="hover:text-neon" href={YOUTUBE_URL} target="_blank">YouTube @CodeStack30</a>
        <a className="hover:text-neon" href={INSTAGRAM_URL} target="_blank">Instagram @codestack30.daily</a>
        <Link className="hover:text-neon" href="/explore">Projects</Link>
        <Link className="hover:text-neon" href="/ai">AI Assistant</Link>
      </p>
    </footer>
  );
}
