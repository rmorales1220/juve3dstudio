import { ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const variants: Record<Variant, string> = {
  solid:
    "bg-terracotta text-ink hover:bg-terracotta-soft hover:-translate-y-0.5 shadow-lg shadow-terracotta/10",
  outline:
    "border border-ink-line text-bone hover:border-terracotta hover:text-terracotta-soft",
  ghost: "text-bone-soft hover:text-terracotta-soft",
};

export default function Button({
  children,
  href,
  variant = "solid",
  className = "",
  type = "button",
  external = false,
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
  external?: boolean;
}) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
