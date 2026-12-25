"use client";
import { useState } from "react";
export default function BookmarkButton({ slug }: { slug: string }) {
  const [msg, setMsg] = useState("");
  async function save() {
    const r = await fetch("/api/bookmarks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug }) });
    setMsg(r.ok ? "★ Saved to your dashboard" : r.status === 401 ? "Login first to bookmark" : "Could not save");
  }
  return <span><button onClick={save} className="rounded-xl bg-white/10 px-5 py-3 font-black hover:bg-white/20">★ Bookmark</button>{msg && <span className="ml-3 text-sm font-semibold text-mint">{msg}</span>}</span>;
}
