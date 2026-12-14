import EditorialPage from "@/components/ui/EditorialPage";
import { site } from "@/lib/site";

export const metadata = { title: "Contact", description: "Corrections, story requests and collaborations.", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  return (
    <EditorialPage kicker="Contact" title="Write to us" intro="Spotted a mistake? Know a tradition we should cover — or one we should handle differently? We'd love to hear it." illustration="speech-bubble" accent="mustard">
      {site.contactEmail ? (
        <p>
          Email us at <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. Corrections are read first.
        </p>
      ) : (
        <p>Our inbox isn&apos;t open yet. Until it is, corrections and story suggestions can be sent through the project&apos;s repository.</p>
      )}
      <h2>Especially welcome</h2>
      <ul>
        <li>Corrections, with a source if you have one.</li>
        <li>Scholars and storytellers from the traditions we cover who&apos;d be willing to review a story.</li>
        <li>Illustrators who love ink, hatching and imperfect lines.</li>
      </ul>
    </EditorialPage>
  );
}
