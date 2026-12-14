import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 font-mono text-[0.8rem] uppercase tracking-[0.12em] font-medium px-5 py-3 min-h-11 transition-[transform,box-shadow,background-color] duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "sketch-pill bg-ink text-paper shadow-[3px_4px_0_0_#A94E43] hover:shadow-[5px_6px_0_0_#A94E43]",
  secondary: "sketch-pill bg-paper-light text-ink shadow-ink-sm hover:shadow-ink",
  accent: "sketch-pill bg-mustard text-ink shadow-ink-sm hover:shadow-ink",
  ghost: "text-ink underline decoration-wavy decoration-terracotta underline-offset-4 px-1 hover:text-terracotta",
};

export function buttonClass(variant = "primary", className = "") {
  return `${base} ${variants[variant] ?? variants.primary} ${className}`;
}

export function ButtonLink({ href, variant = "primary", className = "", children, ...rest }) {
  return (
    <Link href={href} className={buttonClass(variant, className)} {...rest}>
      {children}
    </Link>
  );
}

export function Button({ variant = "primary", className = "", children, type = "button", ...rest }) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...rest}>
      {children}
    </button>
  );
}
