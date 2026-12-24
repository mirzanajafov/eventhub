import type { NextFunction, Request, Response } from "express";

const STATUSES = ["DRAFT", "PUBLISHED", "CANCELLED"];

export function validateEventPatch(req: Request, res: Response, next: NextFunction): void {
  const { title, city, categories, price, capacity, status, organizerId } = req.body;
  const errors = [];

  if (Object.keys(req.body).length === 0) {
    errors.push("body must contain at least one field");
  }

  if (title !== undefined && (typeof title !== "string" || title.trim() === "")) {
    errors.push("title must be a non-empty string");
  }

  if (city !== undefined && (typeof city !== "string" || city.trim() === "")) {
    errors.push("city must be a non-empty string");
  }

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    errors.push("price must be a number >= 0");
  }

  if (capacity !== undefined && (!Number.isInteger(capacity) || capacity < 1)) {
    errors.push("capacity must be a positive integer");
  }

  if (organizerId !== undefined && (!Number.isInteger(organizerId) || organizerId < 1)) {
    errors.push("organizerId must be a positive integer");
  }

  if (categories !== undefined) {
    errors.push("categories cannot be changed with PATCH");
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    errors.push(`status must be one of: ${STATUSES.join(", ")}`);
  }

  if (errors.length > 0) {
    res.status(400).json({ error: "Validation failed", details: errors });
    return;
  }

  next();
}
