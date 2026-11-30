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

function formatPrice(price: number): string {
  if (price === 0) {
    return "free";
  }
  return `${price.toFixed(2)} AZN`;
}

function formatEvent(event: Event): string {
  return `#${event.id} ${event.title} · ${event.city} · ${formatPrice(event.price)}`;
}

function freeEvents(events: Event[]): Event[] {
  return events.filter((event) => event.price === 0);
}

function eventsInCity(events: Event[], city: string): Event[] {
  return events.filter((event) => event.city === city);
}

const events = await fetchEvents();

console.log(`EventHub report · ${events.length} events`);
console.log(`Total capacity: ${totalCapacity(events)}`);
console.log(`Free events: ${freeEvents(events).length}`);

console.log("");
for (const event of events) {
  console.log(formatEvent(event));
}

const baku = eventsInCity(events, "Baku");
console.log("");
console.log(`Baku: ${baku.length} events, capacity ${totalCapacity(baku)}`);
