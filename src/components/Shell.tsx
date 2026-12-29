import { useEffect, useState, type ReactNode } from "react";
import { AnimatedThemeToggler } from "./ui/animated-theme-toggler";
import { Button } from "./ui/button";
import { FlickeringGrid } from "./ui/flickering-grid";

export const APP_URL = "https://notedayof-app.pages.dev/";
export const GITHUB_URL = "https://github.com/SalmonTree1";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm";

export type ShellProps = {
  children: ReactNode;
};

export function Shell({ children }: ShellProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  return (
    <div id="top" className="min-h-screen bg-surface text-ink">
      <header className="sticky top-0 z-50 min-h-12 border-b border-line bg-surface/80 backdrop-blur-md">
        <div className="mx-auto flex min-h-12 max-w-[720px] items-center justify-between px-5">
          <a href="#top" className={`font-sans text-[15px] font-semibold tracking-[-0.02em] text-ink ${focusRing}`}>
            NoteDayOf
          </a>
          <nav aria-label="Main" className="flex items-center gap-3 sm:gap-5">
            <a href="#how" className={`hidden text-[13px] text-muted transition-colors hover:text-ink sm:inline ${focusRing}`}>
              How it works
            </a>
            <a href="#manifesto" className={`hidden text-[13px] text-muted transition-colors hover:text-ink sm:inline ${focusRing}`}>
              What we skip
            </a>
            <a href="#screens" className={`hidden text-[13px] text-muted transition-colors hover:text-ink md:inline ${focusRing}`}>
              Screens
            </a>
            <AnimatedThemeToggler
              duration={360}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-panel text-muted transition-colors hover:text-ink ${focusRing}`}
            />
            <Button href={APP_URL} target="_blank" rel="noopener noreferrer" size="sm">
              Start free
            </Button>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="relative overflow-hidden border-t border-line">
        <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(520px_circle_at_center,white,transparent)]">
          <FlickeringGrid
            className="size-full"
            squareSize={3}
            gridGap={10}
            color={theme === "light" ? "#86868c" : "#a1a1aa"}
            maxOpacity={0.45}
            flickerChance={0.08}
            width={1000}
            height={220}
          />
        </div>
        <div className="relative mx-auto max-w-[720px] px-5 py-12 sm:py-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-sans text-[18px] font-semibold tracking-[-0.02em] text-ink">notedayof</p>
              <p className="mt-1 font-mono text-[11px] text-faint">Dates worth keeping.</p>
            </div>
            <p className="font-mono text-[11px] text-faint">
              Made by <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-muted underline decoration-line underline-offset-4 transition-colors hover:text-ink ${focusRing}`}
              >
                SalmonTree1
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
