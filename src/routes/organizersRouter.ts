import express from "express";
import { getOrganizerStats } from "../controllers/organizersController.js";

export const organizersRouter = express.Router();

organizersRouter.get("/:id/stats", getOrganizerStats);
