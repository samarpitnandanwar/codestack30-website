import { NextResponse } from "next/server";
import { getProjects } from "@/lib/queries";
export const dynamic = "force-dynamic";

// AI assistant: uses an OpenAI-compatible LLM when OPENAI_API_KEY is set.
// Without a key it falls back to a built-in recommender over the DB catalogue,
// so the feature works free, with no key hard-coded anywhere.
export async function POST(req: Request) {
  const { message } = await req.json().catch(() => ({}));
  const question = String(message ?? "").trim();
  if (!question) return NextResponse.json({ error: "Message required" }, { status: 400 });
  const projects = await getProjects();
  const catalogue = projects.map((p) => `- ${p.title} (${p.category}, ${p.difficulty}) [${p.stacks.join(", ")}] /projects/${p.slug}: ${p.description}`).join("\n");

  const apiKey = process.env.OPENAI_API_KEY;
  if (apiKey) {
    try {
      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          messages: [
            { role: "system", content: `You are the CodeStack 30 AI project guide for engineering students and IT professionals. Recommend projects ONLY from this catalogue, with their /projects/<slug> links, and give a short learning path. Be friendly and concise.\n\nCatalogue:\n${catalogue}` },
            { role: "user", content: question },
          ],
          temperature: 0.6,
        }),
      });
      if (r.ok) {
        const data = await r.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) return NextResponse.json({ reply, engine: "llm" });
      }
    } catch { /* fall through to recommender */ }
  }

  // Built-in smart recommender (free, no key needed)
  const words = question.toLowerCase().split(/[^a-z0-9+#.]+/).filter((w) => w.length > 2);
  const scored = projects.map((p) => {
    const hay = `${p.title} ${p.description} ${p.category} ${p.difficulty} ${p.stacks.join(" ")}`.toLowerCase();
    let score = words.reduce((s, w) => s + (hay.includes(w) ? 2 : 0), 0);
    if (/placement|job|interview|resume|career/.test(question.toLowerCase()) && p.featured) score += 3;
    if (/beginner|easy|start|first/.test(question.toLowerCase()) && p.difficulty === "BEGINNER") score += 3;
    if (/advanced|hard|flagship|big/.test(question.toLowerCase()) && p.difficulty === "ADVANCED") score += 3;
    if (/machine learning|\bml\b|\bai\b|data/.test(question.toLowerCase()) && /machine learning|data/i.test(p.category)) score += 4;
    return { p, score };
  }).sort((a, b) => b.score - a.score);
  const top = scored.slice(0, 3).map(({ p }) => p);
  const reply = [
    "Here are my top picks for you from the CodeStack 30 catalogue:",
    ...top.map((p, i) => `${i + 1}. ${p.title} (${p.difficulty} · ${p.stacks.join(", ")}) — ${p.description} Open: /projects/${p.slug} and use Download ZIP to get the code.`),
    "Tip: bookmark the one you like after login, watch the matching 30-second video at 7 AM/7 PM, and build it step by step. Want a beginner-only or ML-only list? Just ask!",
  ].join("\n\n");
  return NextResponse.json({ reply, engine: "builtin-recommender" });
}
