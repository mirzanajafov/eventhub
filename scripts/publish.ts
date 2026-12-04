import { listEvents, updateEvent } from "./eventsApi.js";
import { Repository } from "./repository.js";

const ID = Number(process.argv[2] ?? 7);
const repo = new Repository(await listEvents());
const event = repo.findById(ID);

if (event === null) {
  console.log(`Event #${ID} not found`);
} else if (event.status === "PUBLISHED") {
  console.log(`#${event.id} ${event.title} is already published`);
} else {
  const updated = await updateEvent(ID, { status: "PUBLISHED" });
  console.log(`#${updated.id} ${updated.title}: ${event.status} → ${updated.status}`);
}
