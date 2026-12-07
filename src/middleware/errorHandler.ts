import type { NextFunction, Request, Response } from "express";

// err — express.json()-un xətası (type: "entity.parse.failed") və ya istənilən başqa xəta.
export function errorHandler(err: { type?: string }, req: Request, res: Response, next: NextFunction): void {
  if (err.type === "entity.parse.failed") {
    res.status(400).json({ error: "Invalid JSON body" });
    return;
  }

  console.error(err);
  res.status(500).json({ error: "Internal server error" });
}
