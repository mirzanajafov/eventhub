import express from "express";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { fakeUser } from "./middleware/fakeUser.js";
import { eventsRouter } from "./routes/eventsRouter.js";
import { meRouter } from "./routes/meRouter.js";
import { organizersRouter } from "./routes/organizersRouter.js";

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use(fakeUser);

app.get("/", (req, res) => {
  res.json({ name: "EventHub API", version: "0.17.0" });
});

app.use("/events", eventsRouter);
app.use("/me", meRouter);
app.use("/organizers", organizersRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`EventHub API: http://localhost:${PORT}`);
});
