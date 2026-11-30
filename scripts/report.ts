import type { Event } from "../src/types/event.js";

const API_URL = "http://localhost:3000/events";

async function fetchEvents(): Promise<Event[]> {
  const res = await fetch(API_URL);
  const events: Event[] = await res.json();
  return events;
}

function totalCapacity(events: Event[]): number {
  let total = 0;
  for (const event of events) {
    total += event.capacity;
  }
  return total;
}

const events = await fetchEvents();

console.log(`EventHub report · ${events.length} events`);
console.log(`Total capacity: ${totalCapacity(events)}`);
