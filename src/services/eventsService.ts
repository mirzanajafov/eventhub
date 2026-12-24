import * as eventsRepository from "../repositories/eventsRepository.js";
import type { CreateEventInput, Event, EventFilters, EventWithRelations, UpdateEventInput } from "../types/event.js";

// Service — qaydalar. req, res bilmir, SQL yazmır: data üçün repository-yə gedir.
export async function listEvents(filters: EventFilters): Promise<EventWithRelations[]> {
  return eventsRepository.findAll(filters);
}

export async function getEvent(id: number): Promise<EventWithRelations | null> {
  return eventsRepository.findById(id);
}

export async function createEvent(input: CreateEventInput): Promise<EventWithRelations> {
  return eventsRepository.insert({
    ...input,
    category: input.category ?? null,
    status: input.status ?? "PUBLISHED",
    categories: input.categories ?? [],
  });
}

export async function updateEvent(id: number, changes: UpdateEventInput): Promise<Event | null> {
  return eventsRepository.update(id, changes);
}

export async function deleteEvent(id: number): Promise<boolean> {
  return eventsRepository.remove(id);
}
