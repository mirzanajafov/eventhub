import { prisma } from "../lib/prisma.js";
import type { Event as EventModel } from "../generated/prisma/client.js";
import type { Category, Event, EventWithOrganizer } from "../types/event.js";

// Repository — yalnız baza. req, res, status kodu bilmir. SQL-i Prisma yazır.

// Hələ pg ilə qalanlar. Prisma-ya keçən hər function buradan çıxır.
export { findAll, findById, insert, update, remove } from "./eventsRepository.pg.js";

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
