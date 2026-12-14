import SectionHeading from "@/components/ui/SectionHeading";
import LibraryClient from "@/components/library/LibraryClient";
import { getStoryCards, getCharacterCards } from "@/lib/data";

export const metadata = {
  title: "My Library",
  description: "Your saved stories, bookmarked characters and reading progress.",
  robots: { index: false },
};

export default async function LibraryPage() {
  const [stories, characters] = await Promise.all([getStoryCards(), getCharacterCards()]);
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeading
        as="h1"
        kicker="Guest library · saved on this device"
        title="My Library"
        intro="No account needed. Your shelves live in this browser — clearing your browser data will empty them. Accounts and syncing across devices are on the way."
      />
      <LibraryClient stories={stories} characters={characters} />
    </div>
  );
}
