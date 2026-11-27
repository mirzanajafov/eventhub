import { pool } from "../db/pool.js";
import { events } from "../data/events.js";

const COLUMNS = `id, title, city, category, price, capacity, starts_at AS "startsAt"`;

export async function listEvents(req, res) {
  const { city, category, maxPrice } = req.query;
  const conditions = [];
  const params = [];

  if (city) {
    params.push(city);
    conditions.push(`lower(city) = lower($${params.length})`);
  }

  if (category) {
    params.push(category);
    conditions.push(`category = $${params.length}`);
  }

  if (maxPrice) {
    params.push(maxPrice);
    conditions.push(`price <= $${params.length}`);
  }

  const where = conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
  const sql = `SELECT ${COLUMNS} FROM events ${where} ORDER BY id`;
  const result = await pool.query(sql, params);
  res.json(result.rows);
}

export async function getEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const result = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
  const event = result.rows[0];

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.json(event);
}

export async function createEvent(req, res) {
  const { title, city, category, price, capacity, startsAt } = req.body;

  const result = await pool.query(
    `INSERT INTO events (title, city, category, price, capacity, starts_at)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING ${COLUMNS}`,
    [title, city, category, price, capacity, startsAt]
  );

  res.status(201).json(result.rows[0]);
}

export function updateEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }
  const index = events.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  events[index] = { ...events[index], ...req.body, id };
  res.json(events[index]);
}

export async function deleteEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const result = await pool.query("DELETE FROM events WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.status(204).end();
}
