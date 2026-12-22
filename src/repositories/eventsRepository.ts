import { prisma } from "../lib/prisma.js";
import type { Event as EventModel } from "../generated/prisma/client.js";
import type { Category, Event, EventFilters, EventStatus, EventWithOrganizer, UpdateEventInput } from "../types/event.js";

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

// include ilə gələn obyekt: tədbir + təşkilatçının id-si və adı.
interface EventModelWithOrganizer extends EventModel {
  organizer: { id: number; name: string };
}

function toEventWithOrganizer(row: EventModelWithOrganizer): EventWithOrganizer {
  return { ...toEvent(row), organizer: row.organizer };
}

export async function findAll(filters: EventFilters): Promise<EventWithOrganizer[]> {
  const rows = await prisma.event.findMany({
    where: {
      city: { equals: filters.city, mode: "insensitive" },
      category: filters.category,
      price: { lte: filters.maxPrice },
      status: filters.status as EventStatus | undefined,
      organizer: { name: { equals: filters.organizer, mode: "insensitive" } },
    },
    include: { organizer: { select: { id: true, name: true } } },
    orderBy: { id: "asc" },
  });

  return rows.map(toEventWithOrganizer);
}

export async function findByIdWithOrganizer(id: number): Promise<EventWithOrganizer | null> {
  const row = await prisma.event.findUnique({
    where: { id },
    include: { organizer: { select: { id: true, name: true } } },
  });

  if (row === null) {
    return null;
  }

  return toEventWithOrganizer(row);
}

export async function insert(event: Omit<Event, "id">): Promise<Event> {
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
    },
  });

  return toEvent(row);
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
