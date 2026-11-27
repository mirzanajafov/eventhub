const CATEGORIES = ["tech", "music", "sport", "food"];

export function validateEventPatch(req, res, next) {
  const { title, city, category, price, capacity } = req.body;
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

  if (category !== undefined && !CATEGORIES.includes(category)) {
    errors.push(`category must be one of: ${CATEGORIES.join(", ")}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  next();
}
