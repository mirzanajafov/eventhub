import { createDraft } from "./eventsApi.js";

const event = await createDraft({
  title: "Sheki Halva Workshop",
  city: "Sheki",
  categories: ["food"],
  price: 8,
  capacity: 20,
  startsAt: "2027-02-13T08:00:00.000Z",
  organizerId: 1,
});

console.log(`Draft #${event.id} ${event.title} · ${event.status}`);
