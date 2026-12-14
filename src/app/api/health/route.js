import { contentSourceName } from "@/lib/data";
import { isDatabaseConfigured } from "@/lib/db";
import { json } from "@/lib/api";

export const dynamic = "force-dynamic";

// Reports which content source is active and whether the database answers.
export async function GET() {
  let database = isDatabaseConfigured() ? "configured" : "not_configured";
  if (database === "configured") {
    try {
      const { getPrisma } = await import("@/lib/db");
      await getPrisma().$queryRaw`SELECT 1`;
      database = "reachable";
    } catch {
      database = "unreachable";
    }
  }
  return json({ status: "ok", contentSource: contentSourceName, database, librarySync: database === "reachable" });
}
