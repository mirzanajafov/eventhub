import type { CreateEventInput, Event } from "../src/types/event.js";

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
