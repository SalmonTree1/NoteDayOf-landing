import { useEffect, useState } from "react";
import FluidGlass from "./bits/FluidGlass";
import { APP_URL } from "./Shell";
import { Button } from "./ui/button";
import { HyperText } from "./ui/hyper-text";

const HEADLINE = "Helps you remember\nthe small details,\nnot just their birthdays";

export function Hero() {
  const [fontSize, setFontSize] = useState(46);
  const [glassActive, setGlassActive] = useState(false);
  const [glassText, setGlassText] = useState(HEADLINE);
  const [replayKey, setReplayKey] = useState(0);

  useEffect(() => {
    const syncSize = () => setFontSize(window.innerWidth < 640 ? 33 : 46);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let webgl = false;
    try {
      webgl = Boolean(document.createElement("canvas").getContext("webgl2"));
    } catch {
      webgl = false;
    }
    const syncGlass = () => setGlassActive(webgl && !reduce.matches);
    syncSize();
    syncGlass();
    setReplayKey(1);
    window.addEventListener("resize", syncSize);
    reduce.addEventListener("change", syncGlass);
    return () => {
      window.removeEventListener("resize", syncSize);
      reduce.removeEventListener("change", syncGlass);
    };
  }, []);

  return (
    <section aria-labelledby="hero-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 pb-20 pt-16 sm:pb-28 sm:pt-24">
        <div className="max-w-[576px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            00 / A quiet birthday CRM
          </p>

          <div
            className="relative mt-7 h-[180px] text-ink sm:h-[215px]"
            onMouseEnter={() => {
              if (glassActive) setReplayKey((key) => key + 1);
            }}
          >
            <h1
              id="hero-heading"
              className={`whitespace-pre-line font-pixel text-[33px] font-medium leading-[1.18] sm:text-[46px] ${
                glassActive ? "pointer-events-none opacity-0" : ""
              }`}
            >
              {glassActive ? (
                <HyperText
                  as="span"
                  duration={620}
                  animateOnHover={false}
                  replayKey={replayKey}
                  onTextChange={setGlassText}
                >
                  {HEADLINE}
                </HyperText>
              ) : (
                HEADLINE
              )}
            </h1>
            {glassActive && (
              <div className="absolute inset-0">
                <FluidGlass
                  text={glassText}
                  fontFamily="Geist Pixel"
                  fontWeight={500}
                  fontSize={fontSize}
                  shape="lens"
                  shapes={["lens"]}
                  morphOnClick={false}
                  interaction="follow"
                  idle={false}
                  intro={false}
                  spin={0}
                  wobble={0.25}
                  smoothness={0.7}
                  refraction={0.8}
                  dispersion={0}
                  frost={0}
                  tint={0}
                  reflection={0.35}
                  shadow={0.08}
                  elevation={0.25}
                  size={180}
                  position={[0.72, 0.5]}
                  maxDevicePixelRatio={1.5}
                />
              </div>
            )}
          </div>

          <p className="mt-6 max-w-[520px] font-sans text-[16px] leading-[1.65] text-muted sm:text-[17px]">
            No 11:45 PM dread, no panicked &ldquo;HBD!!&rdquo; texts — just the details that make a wish
            sound like you.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={APP_URL} target="_blank" rel="noopener noreferrer">
              Claim your /u/link — it&rsquo;s free
            </Button>
            <span className="font-mono text-[11px] text-faint">No ads. No streaks. $0 forever.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
