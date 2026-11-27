import { Pool } from "pg";

// Bir Pool bütün app üçün: request gələndə hazır connection götürür, işi bitəndə geri qaytarır.
// Ünvan kodda yox, .env-dədir (DATABASE_URL).
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Boşda gözləyən connection DB tərəfindən bağlananda (məs. docker compose down) Pool "error" atır.
// Listener olmasa, bu xəta bütün prosesi öldürür. Bu listener-i silməyin.
pool.on("error", (error) => {
  console.error("Postgres pool error:", error.message);
});
