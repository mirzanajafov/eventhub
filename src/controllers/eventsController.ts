import type { Request, Response } from "express";
import { pool } from "../db/pool.js";
import * as eventsService from "../services/eventsService.js";

const COLUMNS = `id, title, city, category, price, capacity, starts_at AS "startsAt", status`;

export async function listEvents(req: Request, res: Response): Promise<void> {
  const events = await eventsService.listEvents(req.query);
  res.json(events);
}

export async function getEvent(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const event = await eventsService.getEvent(id);

  if (event === null) {
    res.status(404).json({ error: "Event not found" });
    return;
  }

  res.json(event);
}

export async function createEvent(req: Request, res: Response): Promise<void> {
  const { title, city, category, price, capacity, startsAt, status = "PUBLISHED" } = req.body;

  const result = await pool.query(
    `INSERT INTO events (title, city, category, price, capacity, starts_at, status)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING ${COLUMNS}`,
    [title, city, category, price, capacity, startsAt, status]
  );

  res.status(201).json(result.rows[0]);
}

export async function updateEvent(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const found = await pool.query(`SELECT ${COLUMNS} FROM events WHERE id = $1`, [id]);
  const old = found.rows[0];

  if (!old) {
    res.status(404).json({ error: "Event not found" });
    return;
  }

  const event = { ...old, ...req.body };

  const result = await pool.query(
    `UPDATE events
     SET title = $1, city = $2, category = $3, price = $4, capacity = $5, starts_at = $6, status = $7
     WHERE id = $8
     RETURNING ${COLUMNS}`,
    [event.title, event.city, event.category, event.price, event.capacity, event.startsAt, event.status, id]
  );

  res.json(result.rows[0]);
}

export async function deleteEvent(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const result = await pool.query("DELETE FROM events WHERE id = $1", [id]);

  if (result.rowCount === 0) {
    res.status(404).json({ error: "Event not found" });
    return;
  }

  res.status(204).end();
}
