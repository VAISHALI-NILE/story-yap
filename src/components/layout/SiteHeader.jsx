import Logo from "./Logo";
import HeaderNav from "./HeaderNav";

export default function SiteHeader() {
  return (
    <header className="relative z-40 border-b-2 border-ink/80 bg-paper/90 backdrop-blur-[2px]">
      <div className="mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />
        <HeaderNav />
      </div>
      {/* ragged paper edge */}
      <svg className="pointer-events-none absolute -bottom-[7px] left-0 h-2 w-full text-ink/80" viewBox="0 0 1200 8" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 1 L40 4 L80 2 L130 5 L170 2 L230 4 L290 1 L340 5 L400 2 L450 4 L520 1 L580 5 L640 2 L700 4 L760 1 L820 5 L880 2 L940 4 L1000 1 L1060 5 L1120 2 L1200 4" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
    </header>
  );
}
