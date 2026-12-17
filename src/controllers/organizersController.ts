import type { Request, Response } from "express";
import * as organizersService from "../services/organizersService.js";

export async function getOrganizerStats(req: Request, res: Response): Promise<void> {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    res.status(400).json({ error: "id must be a number" });
    return;
  }

  const stats = await organizersService.getStats(id);

  if (stats === null) {
    res.status(404).json({ error: "Organizer not found" });
    return;
  }

  res.json(stats);
}
