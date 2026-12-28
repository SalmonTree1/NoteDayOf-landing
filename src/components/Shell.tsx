import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "./ui/button";

export const APP_URL = "https://notedayof-app.pages.dev/";
export const GITHUB_URL = "https://github.com/SalmonTree1";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm";

function DotCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spacing = 16;
    let width = 0;
    let height = 0;
    let dots: { x: number; y: number; phase: number; speed: number }[] = [];
    let timer: number | undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      for (let y = spacing / 2; y < height; y += spacing) {
        for (let x = spacing / 2; x < width; x += spacing) {
          dots.push({ x, y, phase: (x * 13 + y * 7) % 100 / 100, speed: 0.4 + ((x + y) % 9) / 18 });
        }
      }
      draw(0);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const light = document.documentElement.dataset.theme === "light";
      const rgb = light ? "134, 134, 140" : "161, 161, 170";
      const seconds = time / 1000;
      for (const dot of dots) {
        const nx = Math.abs((dot.x / width) * 2 - 1);
        const ny = Math.abs((dot.y / height) * 2 - 1);
        const edge = Math.max(0, 1 - Math.pow(nx, 2)) * Math.max(0, 1 - Math.pow(ny, 2));
        const flicker = reduced
          ? 0.5
          : 0.35 + 0.35 * Math.sin(seconds * dot.speed + dot.phase * Math.PI * 2);
        const alpha = edge * flicker * (light ? 0.34 : 0.4);
        if (alpha < 0.01) continue;
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.fillRect(dot.x - 0.75, dot.y - 0.75, 1.5, 1.5);
      }
    };

    resize();
    if (!reduced) {
      timer = window.setInterval(() => draw(performance.now()), 90);
    }
    window.addEventListener("resize", resize);
    return () => {
      if (timer !== undefined) window.clearInterval(timer);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}

export type ShellProps = {
  children: ReactNode;
};

export function Shell({ children }: ShellProps) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    if (next === "light") {
      document.documentElement.dataset.theme = "light";
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      localStorage.setItem("notedayof-theme", next);
    } catch {
      // Theme preference is optional.
    }
  };

  return (
    <div id="top" className="min-h-screen bg-surface text-ink">
      <header className="sticky top-0 z-50 min-h-12 border-b border-line bg-surface/80 backdrop-blur-md">
        <div className="mx-auto flex min-h-12 max-w-[720px] items-center justify-between px-5">
          <a href="#top" className={`font-pixel text-[15px] tracking-tight text-ink ${focusRing}`}>
            notedayof
          </a>
          <nav aria-label="Main" className="flex items-center gap-3 sm:gap-5">
            <a href="#how" className={`hidden text-[13px] text-muted transition-colors hover:text-ink sm:inline ${focusRing}`}>
              How it works
            </a>
            <a href="#manifesto" className={`hidden text-[13px] text-muted transition-colors hover:text-ink sm:inline ${focusRing}`}>
              What we skip
            </a>
            <a href="#showcase" className={`hidden text-[13px] text-muted transition-colors hover:text-ink md:inline ${focusRing}`}>
              Inside
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              aria-pressed={theme === "light"}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-panel text-muted transition-colors hover:text-ink ${focusRing}`}
            >
              {theme === "dark" ? (
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <circle cx="8" cy="8" r="3" />
                  <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3.05 3.05l1.06 1.06M11.89 11.89l1.06 1.06M12.95 3.05l-1.06 1.06M4.11 11.89l-1.06 1.06" />
                </svg>
              ) : (
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M13.5 10.2A5.8 5.8 0 0 1 5.8 2.5a5.8 5.8 0 1 0 7.7 7.7Z" />
                </svg>
              )}
            </button>
            <Button href={APP_URL} target="_blank" rel="noopener noreferrer" size="sm">
              Start free
            </Button>
          </nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="relative overflow-hidden border-t border-line">
        <DotCanvas />
        <div className="relative mx-auto max-w-[720px] px-5 py-12 sm:py-16">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-pixel text-[20px] tracking-tight text-ink">notedayof</p>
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
