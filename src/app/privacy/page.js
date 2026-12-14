import EditorialPage from "@/components/ui/EditorialPage";

export const metadata = { title: "Privacy", description: "What Little Lore stores, and where.", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <EditorialPage kicker="Privacy" title="What we keep (very little)" intro="Little Lore has no accounts, no ads and no tracking scripts." illustration="mirror" accent="mustard">
      <h2>Your library stays on your device</h2>
      <p>Saved stories, bookmarked characters, reading progress and recently explored stories are stored in your browser&apos;s local storage, together with a random guest id. You can clear them from My Library or by clearing your browser data.</p>
      <h2>Optional sync</h2>
      <p>If a Little Lore installation is connected to a database, the same library data can be saved against your random guest id so it survives a browser reset. It contains no name, email or other personal details.</p>
      <h2>Fonts</h2>
      <p>Web fonts are bundled with the site at build time, so your browser doesn&apos;t contact a font service when you read.</p>
    </EditorialPage>
  );
}
