// GET /organizers/:id/stats cavabı.
export interface OrganizerStats {
  organizer: {
    id: number;
    name: string;
  };
  eventCount: number;
  orderCount: number;
  ticketsSold: number;
  revenue: number;
}
