import { pool } from "../db/pool.js";
import type { OrganizerStats } from "../types/organizer.js";

// Hesabatın bir sətri. COUNT və SUM(integer) Postgres-də bigint-dir — pg onu string qaytarır.
interface OrganizerStatsRow {
  id: number;
  name: string;
  event_count: string;
  order_count: string;
  tickets_sold: string;
  revenue: number; // SUM(numeric) → numeric → number (pool.ts-dəki setTypeParser)
}

function toOrganizerStats(row: OrganizerStatsRow): OrganizerStats {
  return {
    organizer: { id: row.id, name: row.name },
    eventCount: Number(row.event_count),
    orderCount: Number(row.order_count),
    ticketsSold: Number(row.tickets_sold),
    revenue: row.revenue,
  };
}

export async function findStats(id: number): Promise<OrganizerStats | null> {
  const result = await pool.query<OrganizerStatsRow>(
    `SELECT u.id, u.name,
            COUNT(DISTINCT e.id) AS event_count,
            COUNT(o.id) AS order_count,
            COALESCE(SUM(o.quantity), 0) AS tickets_sold,
            COALESCE(SUM(o.total_price), 0) AS revenue
     FROM users u
     LEFT JOIN events e ON e.organizer_id = u.id
     LEFT JOIN orders o ON o.event_id = e.id
     WHERE u.id = $1 AND u.role = 'ORGANIZER'
     GROUP BY u.id, u.name`,
    [id]
  );
  const row = result.rows[0];

  if (row === undefined) {
    return null;
  }

  return toOrganizerStats(row);
}
