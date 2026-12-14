import SectionHeading from "./SectionHeading";
import Illustration from "../illustrations/Illustration";

// Layout for text-led pages (about, methodology, privacy, contact).
export default function EditorialPage({ kicker, title, intro, illustration, accent = "sage", children }) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_auto]">
        <SectionHeading as="h1" kicker={kicker} title={title} intro={intro} />
        {illustration && (
          <div className="mx-auto hidden h-48 w-48 rotate-3 place-items-center rounded-full border-2 border-ink bg-sage md:grid">
            <Illustration name={illustration} accent={accent} className="h-40 w-40" />
          </div>
        )}
      </div>
      <div className="prose-lore mt-12 max-w-2xl [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-semibold [&_h2+p]:mt-3 [&_li]:mt-2 [&_ul]:mt-4 [&_ul]:list-['✶__'] [&_ul]:pl-6 [&_a]:underline [&_a]:decoration-wavy [&_a]:decoration-terracotta [&_a]:underline-offset-4">
        {children}
      </div>
    </div>
  );
}
