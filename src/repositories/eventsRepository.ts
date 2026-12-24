import { prisma } from "../lib/prisma.js";
import type { Event as EventModel, Prisma } from "../generated/prisma/client.js";
import type { Category, Event, EventFilters, EventStatus, EventWithRelations, UpdateEventInput } from "../types/event.js";

// Repository — yalnız baza. req, res, status kodu bilmir. SQL-i Prisma yazır.

// Prisma-nın obyekti → API-nin forması: Decimal → number, Date → ISO mətn.
function toEvent(row: EventModel): Event {
  return {
    id: row.id,
    title: row.title,
    city: row.city,
    category: row.category as Category | null,
    price: row.price.toNumber(),
    capacity: row.capacity,
    startsAt: row.startsAt.toISOString(),
    status: row.status,
    organizerId: row.organizerId,
  };
}

// Tədbirlə birlikdə nə gəlir — GET /events və GET /events/:id üçün bir yerdə.
const WITH_RELATIONS = {
  organizer: { select: { id: true, name: true } },
  categories: {
    select: { category: { select: { name: true } } },
    orderBy: { categoryId: "asc" },
  },
} satisfies Prisma.EventInclude;

// WITH_RELATIONS ilə gələn obyekt.
interface EventModelWithRelations extends EventModel {
  organizer: { id: number; name: string };
  categories: { category: { name: string } }[];
}

function toEventWithRelations(row: EventModelWithRelations): EventWithRelations {
  return {
    ...toEvent(row),
    organizer: row.organizer,
    categories: row.categories.map((link) => link.category.name as Category),
  };
}

export async function findAll(filters: EventFilters): Promise<EventWithRelations[]> {
  const rows = await prisma.event.findMany({
    where: {
      city: { equals: filters.city, mode: "insensitive" },
      categories:
        filters.category === undefined ? undefined : { some: { category: { name: filters.category } } },
      price: { lte: filters.maxPrice },
      status: filters.status as EventStatus | undefined,
      organizer: { name: { equals: filters.organizer, mode: "insensitive" } },
    },
    include: WITH_RELATIONS,
    orderBy: { id: "asc" },
  });

  return rows.map(toEventWithRelations);
}

export async function findById(id: number): Promise<EventWithRelations | null> {
  const row = await prisma.event.findUnique({
    where: { id },
    include: WITH_RELATIONS,
  });

  if (row === null) {
    return null;
  }

  return toEventWithRelations(row);
}

export async function insert(event: Omit<EventWithRelations, "id" | "organizer">): Promise<EventWithRelations> {
  const row = await prisma.event.create({
    data: {
      title: event.title,
      city: event.city,
      category: event.category,
      price: event.price,
      capacity: event.capacity,
      startsAt: new Date(event.startsAt),
      status: event.status,
      organizer: { connect: { id: event.organizerId } },
      categories: {
        create: event.categories.map((name) => ({ category: { connect: { name } } })),
      },
    },
    include: WITH_RELATIONS,
  });

  return toEventWithRelations(row);
}

// changes-də olmayan sahə undefined-dır — Prisma ona toxunmur.
// update() olmayan id-də exception atır (P2025), updateManyAndReturn() boş array qaytarır.
export async function update(id: number, changes: UpdateEventInput): Promise<Event | null> {
  const rows = await prisma.event.updateManyAndReturn({
    where: { id },
    data: {
      title: changes.title,
      city: changes.city,
      category: changes.category,
      price: changes.price,
      capacity: changes.capacity,
      startsAt: changes.startsAt === undefined ? undefined : new Date(changes.startsAt),
      status: changes.status,
      organizerId: changes.organizerId,
    },
  });
  const row = rows[0];

  if (row === undefined) {
    return null;
  }

  return toEvent(row);
}

export async function remove(id: number): Promise<boolean> {
  const result = await prisma.event.deleteMany({ where: { id } });
  return result.count === 1;
}
