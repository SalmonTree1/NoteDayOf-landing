import { useEffect, useState, type ComponentType } from "react";
import BlurText from "./bits/BlurText";
import type { VortexProps } from "./bits/Vortex";
import { APP_URL } from "./Shell";
import { Button } from "./ui/button";

const LINES = ["Helps you remember", "the small details,", "not just their birthdays"];

export function Hero() {
  const [Vortex, setVortex] = useState<ComponentType<VortexProps> | null>(null);

  useEffect(() => {
    let active = true;
    import("./bits/Vortex").then((mod) => {
      if (active) setVortex(() => mod.Vortex);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden border-b border-line/60">
      <div className="pointer-events-none absolute inset-0 [mask-image:radial-gradient(560px_circle_at_50%_35%,white,transparent)]">
        {Vortex && <Vortex className="size-full" />}
      </div>
      <div className="relative mx-auto max-w-[720px] px-5 pb-20 pt-16 text-center sm:pb-28 sm:pt-24">
        <div className="mx-auto flex max-w-[680px] flex-col items-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            A quiet birthday CRM
          </p>
          <h1
            id="hero-heading"
            className="mt-7 font-pixel text-[34px] font-medium leading-[1.02] sm:text-[54px] lg:text-[64px]"
          >
            {LINES.map((line, index) => (
              <span key={line} className="block leading-[1.02]">
                <BlurText
                  text={line}
                  trigger="load"
                  animateBy="words"
                  direction="top"
                  effect="blur"
                  blur={6}
                  distance={14}
                  stepDuration={0.42}
                  delay={index * 100}
                />
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[520px] font-sans text-[16px] leading-[1.65] text-muted sm:text-[17px]">
            No 11:45 PM dread, no panicked &ldquo;HBD!!&rdquo; texts — just the details that make a wish
            sound like you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button href={APP_URL} target="_blank" rel="noopener noreferrer">
              Claim your link — it&rsquo;s free
            </Button>
            <span className="font-mono text-[11px] text-faint">No ads. No streaks. $0 forever.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
