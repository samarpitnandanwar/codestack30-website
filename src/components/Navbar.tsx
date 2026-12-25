import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { YOUTUBE_URL, INSTAGRAM_URL } from "@/lib/catalog";

export default async function Navbar() {
  const session = await getServerSession(authOptions).catch(() => null);
  const links = [["Home","/"],["Explore","/explore"],["Projects","/explore"],["Videos","/videos"],["AI Assistant","/ai"],["About","/about"]];
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 font-black text-lg">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon via-volt to-rose2 text-ink">&lt;/&gt;</span>
          CodeStack <span className="text-volt">30</span>
        </Link>
        <div className="ml-auto hidden items-center gap-5 text-sm font-semibold md:flex">
          {links.map(([label, href]) => <Link key={label} href={href} className="hover:text-neon">{label}</Link>)}
          <a href={YOUTUBE_URL} target="_blank" className="rounded-full bg-red-600 px-3 py-1.5">YouTube</a>
          <a href={INSTAGRAM_URL} target="_blank" className="rounded-full bg-gradient-to-r from-fuchsia-600 to-amber-500 px-3 py-1.5">Instagram</a>
          {session?.user
            ? <Link href="/dashboard" className="rounded-full bg-mint px-3 py-1.5 text-ink">Dashboard</Link>
            : <Link href="/login" className="rounded-full bg-white px-3 py-1.5 text-ink">Login</Link>}
        </div>
        <Link href="/explore" className="ml-auto rounded-full bg-volt px-3 py-1.5 text-sm font-bold text-ink md:hidden">Explore</Link>
      </nav>
    </header>
  );
}
