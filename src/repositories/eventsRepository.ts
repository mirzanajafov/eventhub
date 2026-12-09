import { pool } from "../db/pool.js";
import type { Event, EventFilters } from "../types/event.js";

// Repository — yalnız SQL. req, res, status kodu bilmir.
const COLUMNS = `id, title, city, category, price, capacity, starts_at AS "startsAt", status`;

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

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
  const result = await pool.query(sql, params);
  return result.rows;
}

export async function findById(id: number): Promise<Event | null> {
  const result = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
  return result.rows[0] ?? null;
}
