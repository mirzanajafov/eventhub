import { prisma } from "../src/lib/prisma.js";

// Dərs 18 — Prisma Client-in ilk sınağı. Dərs 19-dan eventsRepository.ts da Prisma ilədir.
const events = await prisma.event.findMany({
  where: { status: "PUBLISHED" },
  select: { id: true, title: true, status: true, createdAt: true },
  orderBy: { id: "asc" },
});

console.log(`PUBLISHED: ${events.length}`);
for (const event of events) {
  console.log(`#${event.id} ${event.title} · ${event.status} · ${event.createdAt.toISOString()}`);
}

const organizers = await prisma.user.findMany({
  where: { role: "ORGANIZER" },
  select: { id: true, name: true, createdAt: true },
  orderBy: { id: "asc" },
});

console.log("");
console.log(`ORGANIZER: ${organizers.length}`);
for (const user of organizers) {
  console.log(`#${user.id} ${user.name} · ${user.createdAt.toISOString()}`);
}

await prisma.$disconnect();
