import Link from "next/link";
import EditorialPage from "@/components/ui/EditorialPage";

export const metadata = { title: "About Little Lore", description: "Why Little Lore exists, and how it tells stories.", alternates: { canonical: "/about" } };

export default function AboutPage() {
  return (
    <EditorialPage kicker="About" title="Big stories. Little chapters." intro="Little Lore is an illustrated archive for the curious — for anyone who has heard a name like Karna, Medusa or Ragnarök and wondered what the story actually is." illustration="spider" accent="mustard">
      <p>Most of the world&apos;s great stories live in long books, scholarly editions and half-remembered films. We retell them in short, illustrated chapters you can finish in three to seven minutes — on a commute, in a queue, before bed.</p>
      <h2>What we believe</h2>
      <ul>
        <li><strong>Learning should feel like entertainment.</strong> Comics, character cards and timelines sit alongside the prose.</li>
        <li><strong>Short, not shallow.</strong> Every story says where versions disagree, and what we don&apos;t know.</li>
        <li><strong>Respect first.</strong> Many of these stories belong to living traditions. We say so, and we write accordingly.</li>
        <li><strong>Show our sources.</strong> Every story lists the texts it is based on. <Link href="/sources">Read our methodology</Link>.</li>
      </ul>
      <h2>The drawings</h2>
      <p>Every illustration on the site is drawn as ink line art, with hatching and a limited palette, in the spirit of old encyclopedia plates and independent zines. We don&apos;t use generated imagery.</p>
      <h2>What&apos;s next</h2>
      <p>More cultures, more collections, accounts that sync your library across devices — and stories from Celtic, Indigenous and many other traditions, researched with community sources rather than rushed.</p>
    </EditorialPage>
  );
}
