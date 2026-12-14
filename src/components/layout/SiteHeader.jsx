import Logo from "./Logo";
import HeaderNav from "./HeaderNav";

export default function SiteHeader() {
  return (
    <header className="relative z-40 border-b border-ink/80 bg-paper/90 backdrop-blur-[2px]">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <HeaderNav />
      </div>
      {/* ragged paper edge */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-[5px] h-px bg-gold" aria-hidden="true" />
    </header>
  );
}
