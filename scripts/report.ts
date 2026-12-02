import type { Category, Event, EventStatus } from "../src/types/event.js";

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
  const line = `#${event.id} ${event.title} · ${event.city} · ${formatPrice(event.price)}`;
  if (event.status === "PUBLISHED") {
    return line;
  }
  return `${line} · ${event.status}`;
}

function freeEvents(events: Event[]): Event[] {
  return events.filter((event) => event.price === 0);
}

function eventsWithStatus(events: Event[], status: EventStatus): Event[] {
  return events.filter((event) => event.status === status);
}

function eventsInCity(events: Event[], city: string): Event[] {
  return events.filter((event) => event.city === city);
}

function eventsInCategory(events: Event[], category: Category): Event[] {
  return events.filter((event) => event.category === category);
}

function averagePrice(events: Event[]): number {
  if (events.length === 0) {
    return 0;
  }

  let sum = 0;
  for (const event of events) {
    sum += event.price;
  }
  return sum / events.length;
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
console.log(`Average price: ${averagePrice(events).toFixed(2)} AZN`);
console.log(`Gabala average price: ${averagePrice(eventsInCity(events, "Gabala")).toFixed(2)} AZN`);

const STATUSES: EventStatus[] = ["DRAFT", "PUBLISHED", "CANCELLED"];
console.log("");
for (const status of STATUSES) {
  console.log(`${status}: ${eventsWithStatus(events, status).length}`);
}

const CATEGORIES: Category[] = ["tech", "music", "sport", "food"];
console.log("");
for (const category of CATEGORIES) {
  console.log(`${category}: ${eventsInCategory(events, category).length}`);
}
