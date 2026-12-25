import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
export async function POST(req: Request) {
  const { name, email, password } = await req.json().catch(() => ({}));
  if (!email || !password || String(password).length < 8)
    return NextResponse.json({ error: "Email and a password of 8+ characters are required." }, { status: 400 });
  const cleanEmail = String(email).toLowerCase().trim();
  const existing = await prisma.user.findUnique({ where: { email: cleanEmail } });
  if (existing) return NextResponse.json({ error: "Account already exists. Please login." }, { status: 409 });
  const passwordHash = await bcrypt.hash(String(password), 12);
  const user = await prisma.user.create({ data: { name: name ? String(name) : null, email: cleanEmail, passwordHash } });
  return NextResponse.json({ id: user.id, email: user.email }, { status: 201 });
}
