import type { NextFunction, Request, Response } from "express";

// Kim request göndərir? Hələlik x-user-id header-indən — yoxlamasız, saxta. Dərs 22-də JWT-dən.
export function fakeUser(req: Request, res: Response, next: NextFunction): void {
  const header = req.get("x-user-id");

  if (header !== undefined) {
    req.user = { id: Number(header) };
  }

  next();
}
