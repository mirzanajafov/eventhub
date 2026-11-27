const CATEGORIES = ["tech", "music", "sport", "food"];

export function validateEvent(req, res, next) {
  const { title, city, category, price, capacity } = req.body;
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

  if (category !== undefined && !CATEGORIES.includes(category)) {
    errors.push(`category must be one of: ${CATEGORIES.join(", ")}`);
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  next();
}
