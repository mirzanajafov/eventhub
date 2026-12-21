import "dotenv/config";
import { defineConfig, env } from "prisma/config";

// Prisma CLI-nin (db pull, migrate, generate) konfiqurasiyası. App bunu oxumur.
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("DATABASE_URL"),
  },
});
