import type { NextFunction, Request, Response } from "express";

const CATEGORIES = ["tech", "music", "sport", "food"];
const STATUSES = ["DRAFT", "PUBLISHED", "CANCELLED"];

export function validateEvent(req: Request, res: Response, next: NextFunction): void {
  const { title, city, category, categories, price, capacity, startsAt, status, organizerId } = req.body;
  const errors = [];

  if (typeof title !== "string" || title.trim() === "") {
    errors.push("title is required");
  }

  if (typeof city !== "string" || city.trim() === "") {
    errors.push("city is required");
  }

  if (typeof price !== "number" || price < 0) {
    errors.push("price must be a number >= 0");
  }

  if (!Number.isInteger(capacity) || capacity < 1) {
    errors.push("capacity must be a positive integer");
  }

  if (typeof startsAt !== "string" || Number.isNaN(Date.parse(startsAt))) {
    errors.push("startsAt must be a valid date");
  }

  if (!Number.isInteger(organizerId) || organizerId < 1) {
    errors.push("organizerId must be a positive integer");
  }

  if (category !== undefined && !CATEGORIES.includes(category)) {
    errors.push(`category must be one of: ${CATEGORIES.join(", ")}`);
  }

  if (categories !== undefined && (!Array.isArray(categories) || !categories.every((name) => CATEGORIES.includes(name)))) {
    errors.push(`categories must be an array of: ${CATEGORIES.join(", ")}`);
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
