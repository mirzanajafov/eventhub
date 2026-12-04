import type { CreateEventInput, Event, UpdateEventInput } from "../src/types/event.js";

const BASE_URL = "http://localhost:3000/events";
const API_URL = "http://localhost:3000";

// Bütün request-lər buradan keçir. T — cavabın tipi: onu çağıran deyir.
async function request<T>(method: string, path: string, body?: object): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    throw new Error(`${method} ${path} → ${res.status}: ${await res.text()}`);
  }

  const data: T = await res.json();
  return data;
}

export async function listEvents(): Promise<Event[]> {
  return request<Event[]>("GET", "/events");
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  return request<Event>("POST", "/events", input);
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
