import { getCharacter, getStoryCardsByIds } from "@/lib/data";
import { handle, json, notFound } from "@/lib/api";

export async function GET(_request, { params }) {
  return handle(async () => {
    const { id } = await params;
    const character = await getCharacter(id);
    if (!character) return notFound("Character");
    return json({ character, stories: await getStoryCardsByIds(character.storyIds) });
  });
}
