import { events } from "../data/events.js";

export function listEvents(req, res) {
  const { city, category, maxPrice } = req.query;
  let result = events;

  if (city) {
    result = result.filter((e) => e.city.toLowerCase() === city.toLowerCase());
  }

  if (category) {
    result = result.filter((e) => e.category === category);
  }

  if (maxPrice) {
    result = result.filter((e) => e.price <= Number(maxPrice));
  }

  res.json(result);
}

export function getEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }

  const event = events.find((e) => e.id === id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.json(event);
}

export function createEvent(req, res) {
  const { title, city, category, price, capacity, startsAt } = req.body;
  const id = Math.max(...events.map((e) => e.id)) + 1;
  const event = { id, title, city, category, price, capacity, startsAt };

  events.push(event);
  res.status(201).json(event);
}

export function updateEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }
  const index = events.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  events[index] = { ...events[index], ...req.body, id };
  res.json(events[index]);
}

export function deleteEvent(req, res) {
  const id = Number(req.params.id);

  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "id must be a number" });
  }
  const index = events.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Event not found" });
  }

  events.splice(index, 1);
  res.status(204).end();
}
