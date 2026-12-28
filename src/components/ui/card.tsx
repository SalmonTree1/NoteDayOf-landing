import type { ReactNode } from "react";

export type CardProps = {
  children: ReactNode;
  framed?: boolean;
  className?: string;
};

export function Card({ children, framed = false, className = "" }: CardProps) {
  return (
    <div
      className={`rounded-lg border border-line bg-panel transition-colors duration-[180ms] ${
        framed ? "hover:border-[var(--faint)]/60" : ""
      } ${className}`.trim()}
    >
      {children}
    </div>
  );
}
