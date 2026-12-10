import { createEvent } from "./eventsApi.js";

const event = await createEvent({
  title: "TypeScript Study Night",
  city: "Baku",
  price: 0,
  capacity: 40,
  startsAt: "2027-02-06T15:00:00.000Z",
  status: "PUBLISHED",
  organizerId: 2,
});

console.log(`Created #${event.id} ${event.title} · ${event.status}`);
