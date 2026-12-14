import { Label, Note } from "./Label";
import { CurlyArrow } from "../doodles/Doodles";

/**
 * Editorial section heading: a numbered kicker, a large display title
 * and an optional handwritten aside with a doodled arrow.
 */
export default function SectionHeading({ number, kicker, title, intro, note, id, align = "left", as: Tag = "h2", className = "" }) {
  return (
    <header className={`relative ${align === "center" ? "text-center mx-auto" : ""} max-w-3xl ${className}`}>
      <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
        {number && <span className="font-display italic text-terracotta text-lg">№ {number}</span>}
        {kicker && <Label tone="brown">{kicker}</Label>}
      </div>
      <Tag id={id} className="mt-2 text-[clamp(2rem,5vw,3.4rem)] leading-[1.02] font-semibold text-ink">
        {title}
      </Tag>
      {intro && <p className="mt-3 text-lg text-brown max-w-2xl">{intro}</p>}
      {note && (
        <div className="hidden md:flex absolute -right-4 top-2 translate-x-full items-start gap-1 text-terracotta max-w-[13rem]">
          <CurlyArrow className="w-14 h-9 shrink-0 -scale-x-100 mt-4" />
          <Note>{note}</Note>
        </div>
      )}
    </header>
  );
}
