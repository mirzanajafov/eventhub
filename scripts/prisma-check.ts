import { prisma } from "../src/lib/prisma.js";

// Dərs 18 — Prisma Client-in ilk sınağı. Repository hələ pg ilədir (Dərs 19).
const events = await prisma.event.findMany({
  where: { status: "PUBLISHED" },
  select: { id: true, title: true, status: true, createdAt: true },
  orderBy: { id: "asc" },
});

console.log(`PUBLISHED: ${events.length}`);
for (const event of events) {
  console.log(`#${event.id} ${event.title} · ${event.status} · ${event.createdAt.toISOString()}`);
}

await prisma.$disconnect();
