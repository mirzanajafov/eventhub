import { getEvent, updateEvent } from "./eventsApi.js";

const ID = 7;
const event = await getEvent(ID);

if (event.status === "PUBLISHED") {
  console.log(`#${event.id} ${event.title} is already published`);
} else {
  const updated = await updateEvent(ID, { status: "PUBLISHED" });
  console.log(`#${updated.id} ${updated.title}: ${event.status} → ${updated.status}`);
}
