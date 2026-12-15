import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 font-caps text-[0.74rem] uppercase tracking-[0.16em] font-semibold px-5 py-3 min-h-11 transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none";

const variants = {
  primary: "frame-pill bg-oxblood text-paper-light hover:bg-ink",
  secondary: "frame-pill bg-transparent text-ink hover:bg-ink hover:text-paper-light",
  accent: "frame-pill bg-gold text-ink hover:bg-ink hover:text-paper-light",
  ghost: "text-ink underline decoration-gold decoration-2 underline-offset-4 px-1 hover:text-oxblood",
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
