import { getCollections } from "@/lib/data";
import { handle, json } from "@/lib/api";

export async function GET() {
  return handle(async () => json({ collections: await getCollections() }));
}
