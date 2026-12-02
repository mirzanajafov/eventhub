// Bir tədbirin status-u — DB-dəki CHECK ilə eyni üç dəyər.
export type EventStatus = "DRAFT" | "PUBLISHED" | "CANCELLED";

// Kateqoriyalar — validateEvent-dəki CATEGORIES ilə eyni dörd dəyər.
export type Category = "tech" | "music" | "sport" | "food";

// GET /events cavabındakı bir tədbirin forması.
export interface Event {
  readonly id: number;
  title: string;
  city: string;
  category: Category | null;
  price: number;
  capacity: number;
  startsAt: string;
  status: EventStatus;
}
