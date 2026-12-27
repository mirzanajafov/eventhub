import type { NextFunction, Request, Response } from "express";

// Login-də yalnız forma yoxlanır: hər ikisi mətn olsun. Parolun düzgünlüyünü authService yoxlayır.
export function validateLogin(req: Request, res: Response, next: NextFunction): void {
  const { email, password } = req.body;
  const errors = [];

  if (typeof email !== "string" || email === "") {
    errors.push("email is required");
  }

  if (typeof password !== "string" || password === "") {
    errors.push("password is required");
  }

  if (errors.length > 0) {
    res.status(400).json({ error: "Validation failed", details: errors });
    return;
  }

  next();
}
