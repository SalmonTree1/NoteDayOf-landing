import type { ReactNode } from "react";

export type BadgeProps = {
  children: ReactNode;
  tone?: "neutral" | "accent";
  dot?: boolean;
  className?: string;
};

export function Badge({ children, tone = "neutral", dot = false, className = "" }: BadgeProps) {
  const toneClass =
    tone === "accent"
      ? "border-[var(--danger)]/40 bg-accent/15 text-[var(--danger)]"
      : "border-line bg-pill text-muted";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] tracking-[0.02em] ${toneClass} ${className}`.trim()}
    >
      {dot && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-accent" />}
      {children}
    </span>
  );
}
