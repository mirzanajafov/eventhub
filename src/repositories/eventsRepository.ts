import { pool } from "../db/pool.js";
import type { Event, EventFilters } from "../types/event.js";

// Repository — yalnız SQL. req, res, status kodu bilmir.
const COLUMNS = `id, title, city, category, price, capacity, starts_at AS "startsAt", status, organizer_id AS "organizerId"`;

export async function findAll(filters: EventFilters): Promise<Event[]> {
  const conditions = [];
  const params = [];

  if (filters.city) {
    params.push(filters.city);
    conditions.push(`lower(city) = lower($${params.length})`);
  }

  if (filters.category) {
    params.push(filters.category);
    conditions.push(`category = $${params.length}`);
  }

  if (filters.maxPrice) {
    params.push(filters.maxPrice);
    conditions.push(`price <= $${params.length}`);
  }

  if (filters.status) {
    params.push(filters.status);
    conditions.push(`status = $${params.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
  const result = await pool.query(sql, params);
  return result.rows;
}

export async function findById(id: number): Promise<Event | null> {
  const result = await pool.query<Event>(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
  return result.rows[0] ?? null;
}

export async function insert(event: Omit<Event, "id">): Promise<Event> {
  const result = await pool.query(
    `INSERT INTO events (title, city, category, price, capacity, starts_at, status, organizer_id)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING ${COLUMNS}`,
    [event.title, event.city, event.category, event.price, event.capacity, event.startsAt, event.status, event.organizerId]
  );
  return result.rows[0];
}

export async function update(id: number, event: Omit<Event, "id">): Promise<Event> {
  const result = await pool.query(
    `UPDATE events
     SET title = $1, city = $2, category = $3, price = $4, capacity = $5, starts_at = $6, status = $7, organizer_id = $8
     WHERE id = $9
     RETURNING ${COLUMNS}`,
    [event.title, event.city, event.category, event.price, event.capacity, event.startsAt, event.status, event.organizerId, id]
  );
  return result.rows[0];
}

export async function remove(id: number): Promise<boolean> {
  const result = await pool.query("DELETE FROM events WHERE id = $1", [id]);
  return result.rowCount === 1;
}
