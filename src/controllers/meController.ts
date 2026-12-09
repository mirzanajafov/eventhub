import type { Request, Response } from "express";

export function getMe(req: Request, res: Response): void {
  if (req.user === undefined) {
    res.status(401).json({ error: "x-user-id header is required" });
    return;
  }

  res.json(req.user);
}
