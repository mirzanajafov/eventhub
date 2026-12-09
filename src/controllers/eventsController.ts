import type { Request, Response } from "express";
import * as eventsService from "../services/eventsService.js";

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
  const event = await eventsService.createEvent(req.body);
  res.status(201).json(event);
}

export async function updateEvent(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const event = await eventsService.updateEvent(id, req.body);

  if (event === null) {
    res.status(404).json({ error: "Event not found" });
    return;
  }

  res.json(event);
}

export async function deleteEvent(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const deleted = await eventsService.deleteEvent(id);

  if (!deleted) {
    res.status(404).json({ error: "Event not found" });
    return;
  }

  res.status(204).end();
}
