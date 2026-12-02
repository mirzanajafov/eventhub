import type { CreateEventInput, Event, UpdateEventInput } from "../src/types/event.js";

const BASE_URL = "http://localhost:3000/events";

export async function listEvents(): Promise<Event[]> {
  const res = await fetch(BASE_URL);
  const events: Event[] = await res.json();
  return events;
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  if (!res.ok) {
    throw new Error(`POST /events → ${res.status}: ${await res.text()}`);
  }

  const event: Event = await res.json();
  return event;
}

export async function updateEvent(id: number, changes: UpdateEventInput): Promise<Event> {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(changes),
  });

  if (!res.ok) {
    throw new Error(`PATCH /events/${id} → ${res.status}: ${await res.text()}`);
  }

  const event: Event = await res.json();
  return event;
}

export async function getEvent(id: number): Promise<Event> {
  const res = await fetch(`${BASE_URL}/${id}`);

  if (!res.ok) {
    throw new Error(`GET /events/${id} → ${res.status}: ${await res.text()}`);
  }

  const event: Event = await res.json();
  return event;
}
