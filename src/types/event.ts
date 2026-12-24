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
  organizerId: number;
}

// GET /events və GET /events/:id cavabı: tədbir + təşkilatçı + kateqoriyalar.
export interface EventWithRelations extends Event {
  organizer: {
    id: number;
    name: string;
  };
  categories: Category[];
}

// POST /events body-si: id-ni DB verir, categories və status göndərilməyə bilər.
export interface CreateEventInput {
  title: string;
  city: string;
  category?: Category;
  price: number;
  capacity: number;
  startsAt: string;
  status?: EventStatus;
  organizerId: number;
  categories?: Category[];
}

// PATCH /events/:id body-si: categories-dən başqa hər sahə, hamısı optional.
export type UpdateEventInput = Partial<Omit<CreateEventInput, "categories">>;

// GET /events?city=&category=&maxPrice=&status=&organizer= — query-dən gələn filtrlər: hamısı mətn, hamısı optional.
export interface EventFilters {
  city?: string;
  category?: string;
  maxPrice?: string;
  status?: string;
  organizer?: string;
}
