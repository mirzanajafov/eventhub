// Bir tədbirin status-u — DB-dəki CHECK ilə eyni üç dəyər.
export type EventStatus = "DRAFT" | "PUBLISHED" | "CANCELLED";

// GET /events cavabındakı bir tədbirin forması.
export interface Event {
  readonly id: number;
  title: string;
  city: string;
  category: string | null;
  price: number;
  capacity: number;
  startsAt: string;
  status: EventStatus;
}
