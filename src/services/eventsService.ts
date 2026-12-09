import * as eventsRepository from "../repositories/eventsRepository.js";
import type { CreateEventInput, Event, EventFilters } from "../types/event.js";

// Service — qaydalar. req, res bilmir, SQL yazmır: data üçün repository-yə gedir.
export async function listEvents(filters: EventFilters): Promise<Event[]> {
  return eventsRepository.findAll(filters);
}

export async function getEvent(id: number): Promise<Event | null> {
  return eventsRepository.findById(id);
}

export async function createEvent(input: CreateEventInput): Promise<Event> {
  return eventsRepository.insert({
    ...input,
    category: input.category ?? null,
    status: input.status ?? "PUBLISHED",
  });
}

export async function deleteEvent(id: number): Promise<boolean> {
  return eventsRepository.remove(id);
}
