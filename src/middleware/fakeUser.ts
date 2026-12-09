import type { NextFunction, Request, Response } from "express";

// Kim request göndərir? Hələlik x-user-id header-indən — yoxlamasız, saxta. Dərs 22-də JWT-dən.
export function fakeUser(req: Request, res: Response, next: NextFunction): void {
  const header = req.get("x-user-id");
  const id = Number(header);

  if (header !== undefined && !Number.isNaN(id)) {
    req.user = { id };
  }

  next();
}
