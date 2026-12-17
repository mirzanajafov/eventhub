import * as organizersRepository from "../repositories/organizersRepository.js";
import type { OrganizerStats } from "../types/organizer.js";

export async function getStats(id: number): Promise<OrganizerStats | null> {
  return organizersRepository.findStats(id);
}
