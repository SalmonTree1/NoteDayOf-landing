import { UpNextPreview } from "./Mockups";
import { APP_URL } from "./Shell";
import { Button } from "./ui/button";

export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 pb-16 pt-16 sm:pb-24 sm:pt-24">
        <div className="max-w-[576px]">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
            00 / A quiet birthday CRM
          </p>
          <h1
            id="hero-heading"
            className="mt-6 text-[36px] font-semibold leading-[1.06] tracking-[-0.035em] text-ink sm:text-[52px]"
          >
            <span className="nd-reveal block" style={{ animationDelay: "40ms" }}>
              Helps you remember the small details,
            </span>
            <span className="nd-reveal block" style={{ animationDelay: "120ms" }}>
              not just their birthdays
            </span>
          </h1>
          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.65] text-muted sm:text-[17px]">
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

        <div className="mt-14 sm:mt-16">
          <UpNextPreview stagger />
        </div>
      </div>
    </section>
  );
}
