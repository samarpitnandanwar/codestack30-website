"use client";
import { useState } from "react";
type Msg = { role: "user" | "assistant"; text: string };
export default function AiChat() {
  const [msgs, setMsgs] = useState<Msg[]>([{ role: "assistant", text: "Hi! I am the CodeStack 30 AI guide 🤖 Tell me your goal — e.g. 'I want a machine learning project for placements' or 'beginner React project' — and I will recommend projects from our catalogue." }]);
  const [input, setInput] = useState(""); const [busy, setBusy] = useState(false);
  async function send(e: React.FormEvent) {
    e.preventDefault(); if (!input.trim()) return;
    const question = input; setInput(""); setBusy(true);
    setMsgs((m) => [...m, { role: "user", text: question }]);
    try {
      const r = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: question }) });
      const d = await r.json();
      setMsgs((m) => [...m, { role: "assistant", text: d.reply ?? "Sorry, I could not answer that." }]);
    } catch { setMsgs((m) => [...m, { role: "assistant", text: "Network error — please try again." }]); }
    setBusy(false);
  }
  return (
    <div className="glass mx-auto mt-8 max-w-3xl rounded-3xl p-5">
      <div className="max-h-[480px] space-y-3 overflow-y-auto pr-1">
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${m.role === "user" ? "ml-auto bg-neon font-semibold text-ink" : "bg-white/10"}`}>{m.text}</div>
        ))}
        {busy && <div className="w-max rounded-2xl bg-white/10 px-4 py-3 text-sm">Thinking…</div>}
      </div>
      <form onSubmit={send} className="mt-4 flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask for a project recommendation…" className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:border-neon" />
        <button disabled={busy} className="rounded-xl bg-volt px-6 font-black text-ink disabled:opacity-60">Ask AI</button>
      </form>
    </div>
  );
}
