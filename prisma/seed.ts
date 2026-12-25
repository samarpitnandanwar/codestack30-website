import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { PROJECTS, VIDEOS } from "../src/lib/catalog";

const prisma = new PrismaClient();

async function main() {
  for (const p of PROJECTS) {
    await prisma.project.upsert({
      where: { slug: p.slug },
      update: { ...p, files: p.files },
      create: { ...p, files: p.files },
    });
  }
  for (const v of VIDEOS) {
    await prisma.video.upsert({
      where: { youtubeUrl: v.youtubeUrl },
      update: v,
      create: v,
    });
  }
  // Demo login so Samarpit can test auth immediately. Change/delete in production!
  const passwordHash = await bcrypt.hash("demo1234", 12);
  await prisma.user.upsert({
    where: { email: "demo@codestack30.dev" },
    update: {},
    create: { name: "Demo User", email: "demo@codestack30.dev", passwordHash, role: "ADMIN" },
  });
  console.log(`Seeded ${PROJECTS.length} projects, ${VIDEOS.length} videos, demo user demo@codestack30.dev / demo1234`);
}

main().finally(() => prisma.$disconnect());
