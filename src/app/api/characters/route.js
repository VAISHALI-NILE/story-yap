import { getCharacters } from "@/lib/data";
import { handle, json } from "@/lib/api";

export async function GET(request) {
  return handle(async () => {
    const culture = new URL(request.url).searchParams.get("culture");
    const characters = (await getCharacters()).filter((c) => !culture || c.culture === culture);
    return json({ count: characters.length, characters });
  });
}
