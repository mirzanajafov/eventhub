import * as eventsRepository from "../repositories/eventsRepository.js";
import type { CreateEventInput, Event, EventFilters, EventWithOrganizer, UpdateEventInput } from "../types/event.js";

// Service — qaydalar. req, res bilmir, SQL yazmır: data üçün repository-yə gedir.
export async function listEvents(filters: EventFilters): Promise<EventWithOrganizer[]> {
  return eventsRepository.findAll(filters);
}

export async function getEvent(id: number): Promise<EventWithOrganizer | null> {
  return eventsRepository.findByIdWithOrganizer(id);
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  return eventsRepository.insert({
    ...input,
    category: input.category ?? null,
    status: input.status ?? "PUBLISHED",
  });
}

export async function updateEvent(id: number, changes: UpdateEventInput): Promise<Event | null> {
  const old = await eventsRepository.findById(id);

  if (old === null) {
    return null;
  }

  return eventsRepository.update(id, { ...old, ...changes });
}

export async function deleteEvent(id: number): Promise<boolean> {
  return eventsRepository.remove(id);
}
