import * as eventsRepository from "../repositories/eventsRepository.js";
import type { Event, EventFilters } from "../types/event.js";

// Service — qaydalar. req, res bilmir, SQL yazmır: data üçün repository-yə gedir.
export async function listEvents(filters: EventFilters): Promise<Event[]> {
  return eventsRepository.findAll(filters);
}

export async function getEvent(id: number): Promise<Event | null> {
  return eventsRepository.findById(id);
}
