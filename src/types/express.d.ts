import type { AuthUser } from "./auth.js";

// Express-in Request interface-inə bizim sahəni əlavə edirik — declaration merging.
// Kod yoxdur, yalnız tip: tsc oxuyur, tsx və build ona toxunmur.
declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}
