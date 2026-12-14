import EditorialPage from "@/components/ui/EditorialPage";

export const metadata = { title: "Sources & methodology", description: "How Little Lore researches, retells and reviews stories from mythology, folklore and history.", alternates: { canonical: "/sources" } };

export default function SourcesPage() {
  return (
    <EditorialPage kicker="Sources & methodology" title="How we tell a story" intro="Myths have no single correct version. Our job is to tell one clearly, say where it comes from, and point out where the tellers disagree." illustration="scroll">
      <h2>What kind of story is it?</h2>
      <p>Every story is labelled as <em>mythology</em>, <em>folklore</em>, <em>epic literature</em>, <em>history &amp; legend</em>, a <em>symbol</em> or an <em>expression</em>. Religious stories are presented as beliefs and literature, not as historical record — and when a tradition is practised today, the story page says so.</p>
      <h2>Sources</h2>
      <p>Each story lists the texts it is based on, marked by type:</p>
      <ul>
        <li><strong>Primary text</strong> — the ancient or traditional source itself (for example, Hesiod&apos;s <em>Theogony</em> or the <em>Kojiki</em>).</li>
        <li><strong>Translation</strong> — the published translation we read it in.</li>
        <li><strong>Scholarship</strong> — modern research that informs the retelling.</li>
        <li><strong>Retelling</strong> — well-known modern versions, noted for context.</li>
      </ul>
      <p>We never invent citations. When a reference link has not yet been checked by an editor, we leave it out rather than guess.</p>
      <h2>Versions differ</h2>
      <p>When sources disagree, the story shows a “Versions differ” note instead of quietly choosing one. Quotes are labelled as <em>translation</em>, <em>paraphrase</em> or <em>retelling</em>.</p>
      <h2>Editorial review</h2>
      <p>Stories in this first volume were written for the Little Lore pilot and are marked <em>awaiting expert review</em> until a specialist in that tradition has read them. If you spot an error, please tell us via the contact page.</p>
      <h2>Living and Indigenous traditions</h2>
      <p>Some stories are sacred, or belong to specific communities. We would rather publish nothing than retell a story we have no right to tell. That&apos;s why some cultures in the archive are marked “coming soon”.</p>
    </EditorialPage>
  );
}
