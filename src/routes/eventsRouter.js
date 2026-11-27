import express from "express";
import { validateEvent } from "../middleware/validateEvent.js";
import { validateEventPatch } from "../middleware/validateEventPatch.js";
import {
  listEvents,
  getEvent,
  createEvent,
  updateEvent,
  deleteEvent,
} from "../controllers/eventsController.js";

export const eventsRouter = express.Router();

eventsRouter.get("/", listEvents);
eventsRouter.get("/:id", getEvent);
eventsRouter.post("/", validateEvent, createEvent);
eventsRouter.patch("/:id", validateEventPatch, updateEvent);
eventsRouter.delete("/:id", deleteEvent);
