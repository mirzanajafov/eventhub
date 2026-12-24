import type { CreateEventInput, Event, EventWithRelations, UpdateEventInput } from "../src/types/event.js";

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

export async function listEvents(): Promise<EventWithRelations[]> {
  return request<EventWithRelations[]>("GET", "/events");
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  return request<Event>("POST", "/events", input);
}

export async function createDraft(input: Omit<CreateEventInput, "status">): Promise<Event> {
  return createEvent({ ...input, status: "DRAFT" });
}

export async function updateEvent(id: number, changes: UpdateEventInput): Promise<Event> {
  return request<Event>("PATCH", `/events/${id}`, changes);
}

export async function getEvent(id: number): Promise<Event> {
  return request<Event>("GET", `/events/${id}`);
}
