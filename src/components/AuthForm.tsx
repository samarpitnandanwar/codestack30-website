"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const [name, setName] = useState(""); const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setError("");
    if (mode === "signup") {
      const r = await fetch("/api/auth/signup", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name, email, password }) });
      if (!r.ok) { const d = await r.json().catch(() => ({})); setError(d.error ?? "Signup failed"); setBusy(false); return; }
    }
    const res = await signIn("credentials", { email, password, redirect: false });
    setBusy(false);
    if (res?.error) setError("Wrong email or password."); else { router.push("/dashboard"); router.refresh(); }
  }
  const input = "w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 outline-none focus:border-neon";
  return (
    <form onSubmit={submit} className="glass mx-auto mt-8 max-w-md space-y-4 rounded-3xl p-7">
      {mode === "signup" && <input className={input} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required />}
      <input className={input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
      <input className={input} type="password" placeholder="Password (min 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} />
      {error && <p className="text-sm font-semibold text-rose2">{error}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-volt py-3 font-black text-ink disabled:opacity-60">{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Login"}</button>
      <p className="text-center text-sm text-slate-300">
        {mode === "signup" ? <>Already have an account? <Link href="/login" className="font-bold text-neon">Login</Link></>
          : <>New here? <Link href="/signup" className="font-bold text-neon">Create account</Link></>}
      </p>
    </form>
  );
}
