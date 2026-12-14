// Prisma client singleton (PostgreSQL via the node-postgres driver adapter).
// Only imported when a database is actually configured.
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis;

export function isDatabaseConfigured() {
  return Boolean(process.env.DATABASE_URL);
}

export function getPrisma() {
  if (!isDatabaseConfigured()) {
    throw new Error("DATABASE_URL is not set. See .env.example and README → Database.");
  }
  if (!globalForPrisma.__llPrisma) {
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
    globalForPrisma.__llPrisma = new PrismaClient({ adapter });
  }
  return globalForPrisma.__llPrisma;
}
