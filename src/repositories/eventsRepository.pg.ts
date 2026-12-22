import { pool } from "../db/pool.js";
import type { Category, Event, EventFilters, EventStatus, EventWithOrganizer } from "../types/event.js";

// Repository — yalnız SQL. req, res, status kodu bilmir.
const COLUMNS = `id, title, city, category, price, capacity, starts_at, status, organizer_id`;

// DB-dən gələn sətir: sütun adları SQL-dəki kimi (snake_case), dəyərlər — pg-nin verdiyi JS tipləri.
// Bu tiplər repository-dən çıxmır: controller və service yalnız Event görür.
interface EventRow {
  id: number;
  title: string;
  city: string;
  category: Category | null;
  price: number; // numeric → number (pool.ts-dəki setTypeParser)
  capacity: number;
  starts_at: Date; // timestamptz → Date
  status: EventStatus;
  organizer_id: number;
}

// Sətir → API-nin forması. snake_case → camelCase yalnız burada olur.
function toEvent(row: EventRow): Event {
  return {
    id: row.id,
    title: row.title,
    city: row.city,
    category: row.category,
    price: row.price,
    capacity: row.capacity,
    startsAt: row.starts_at.toISOString(),
    status: row.status,
    organizerId: row.organizer_id,
  };
}

interface EventWithOrganizerRow extends EventRow {
  organizer_name: string;
}

function toEventWithOrganizer(row: EventWithOrganizerRow): EventWithOrganizer {
  return {
    ...toEvent(row),
    organizer: { id: row.organizer_id, name: row.organizer_name },
  };
}

// Tədbir + təşkilatçının adı. Sonuna WHERE / ORDER BY əlavə olunur.
const SELECT_WITH_ORGANIZER = `
  SELECT e.id, e.title, e.city, e.category, e.price, e.capacity, e.starts_at, e.status, e.organizer_id,
         u.name AS organizer_name
  FROM events e
  INNER JOIN users u ON u.id = e.organizer_id`;

export async function findAll(filters: EventFilters): Promise<EventWithOrganizer[]> {
  const conditions = [];
  const params = [];

  if (filters.city) {
    params.push(filters.city);
    conditions.push(`lower(e.city) = lower($${params.length})`);
  }

  if (filters.category) {
    params.push(filters.category);
    conditions.push(`e.category = $${params.length}`);
  }

  if (filters.maxPrice) {
    params.push(filters.maxPrice);
    conditions.push(`e.price <= $${params.length}`);
  }

  if (filters.status) {
    params.push(filters.status);
    conditions.push(`e.status = $${params.length}`);
  }

  if (filters.organizer) {
    params.push(filters.organizer);
    conditions.push(`lower(u.name) = lower($${params.length})`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `${SELECT_WITH_ORGANIZER} ${where} ORDER BY e.id`;
  const result = await pool.query<EventWithOrganizerRow>(sql, params);
  return result.rows.map(toEventWithOrganizer);
}

export async function findById(id: number): Promise<Event | null> {
  const result = await pool.query<EventRow>(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
  const row = result.rows[0];

  if (row === undefined) {
    return null;
  }

  return toEvent(row);
}

export async function findByIdWithOrganizer(id: number): Promise<EventWithOrganizer | null> {
  const result = await pool.query<EventWithOrganizerRow>(`${SELECT_WITH_ORGANIZER} WHERE e.id = $1`, [id]);
  const row = result.rows[0];

  if (row === undefined) {
    return null;
  }

  return toEventWithOrganizer(row);
}

export async function insert(event: Omit<Event, "id">): Promise<Event> {
  const result = await pool.query<EventRow>(
    `INSERT INTO events (title, city, category, price, capacity, starts_at, status, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING ${COLUMNS}`,
    [event.title, event.city, event.category, event.price, event.capacity, event.startsAt, event.status, event.organizerId]
  );
  return toEvent(result.rows[0]);
}

export async function update(id: number, event: Omit<Event, "id">): Promise<Event> {
  const result = await pool.query<EventRow>(
    `UPDATE events
     SET title = $1, city = $2, category = $3, price = $4, capacity = $5, starts_at = $6, status = $7, organizer_id = $8
     WHERE id = $9
     RETURNING ${COLUMNS}`,
    [event.title, event.city, event.category, event.price, event.capacity, event.startsAt, event.status, event.organizerId, id]
  );
  return toEvent(result.rows[0]);
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM events WHERE id = $1", [id]);
  return result.rowCount === 1;
}
