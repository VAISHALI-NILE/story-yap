import { defineConfig } from "prisma/config";

// DATABASE_URL is only needed for commands that talk to the database
// (db push, seed). `prisma generate` works without it.
export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: process.env.DATABASE_URL ?? "postgresql://localhost:5432/little_lore",
  },
});
