// GET /events cavabındakı bir tədbirin forması — Dərs 9-un COLUMNS-u ilə eyni sahələr.
export type Event = {
  id: number;
  title: string;
  city: string;
  category: string | null;
  price: number;
  capacity: number;
  startsAt: string;
};
