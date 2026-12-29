import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md";

export type ButtonProps = {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  "aria-label"?: string;
};

const base =
  "inline-flex items-center justify-center gap-1.5 rounded-full border font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-surface whitespace-nowrap";

const variants: Record<Variant, string> = {
  primary: "border-transparent bg-accent text-on-accent hover:bg-[var(--accent-hover)]",
  secondary: "border-line bg-pill text-ink hover:bg-field",
  ghost: "border-transparent text-muted hover:text-ink hover:bg-[var(--row-hover)]",
};

const sizes: Record<Size, string> = {
  sm: "h-8 px-3 text-[13px]",
  md: "h-10 px-4 text-[14px]",
};

export function Button({
  children,
  href,
  target,
  rel,
  variant = "primary",
  size = "md",
  className = "",
  "aria-label": ariaLabel,
}: ButtonProps) {
  const classes = `${base} pill-expand ${variants[variant]} ${sizes[size]} ${className}`.trim();
  if (href) {
    return (
      <a href={href} target={target} rel={rel} aria-label={ariaLabel} data-size={size} className={classes}>
        {children}
      </a>
    );
  }
  return (
    <button type="button" aria-label={ariaLabel} data-size={size} className={classes}>
      {children}
    </button>
  );
}
