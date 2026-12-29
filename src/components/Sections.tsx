import { useEffect, useState } from "react";
import { Card, default as CardSwap } from "./bits/CardSwap";
import FolderFloat from "./bits/FolderFloat";
import { APP_URL } from "./Shell";
import { BlurFade } from "./ui/blur-fade";
import { Button } from "./ui/button";

type SectionHeaderProps = {
  label: string;
  meta?: string;
};

const screens = [
  { label: "Up Next", src: "/screens/up-next.webp", alt: "notedayof Up Next home screen showing today's birthday wish and upcoming dates" },
  { label: "Contact profile", src: "/screens/contact.webp", alt: "notedayof contact profile with context scratchpad, gift vault, and reminder rules" },
  { label: "Birthday link", src: "/screens/magic-link.webp", alt: "notedayof public birthday link form with no login required" },
  { label: "Pending inbox", src: "/screens/inbox.webp", alt: "notedayof pending inbox with approve, merge, and dismiss actions" },
  { label: "Settings & sync", src: "/screens/settings.webp", alt: "notedayof settings and private calendar feed sync" },
];

const steps = [
  {
    title: "Drop one link",
    body: "Put your link in the group chat. Friends fill in their birthday and favorite things — no account for them, no Sunday spent typing 50 dates. Approve or merge in one click.",
  },
  {
    title: "Remember the person",
    body: "Sizes, coffee orders, allergies, how you met, and past gifts sit right beside their name. A scratchpad, not a spreadsheet.",
  },
  {
    title: "Act in one tap",
    body: "Reminders at 14 days, 3 days, and 8:00 AM local time, plus a private calendar feed if you want one. Then one tap into WhatsApp, Telegram, or SMS with the wish already written.",
  },
];

const refusals = [
  { title: "No AI gift spam", body: "Suggestions you didn't ask for, generated from who knows what." },
  { title: "No group voting gimmicks", body: "Nobody needs a committee to buy a birthday present." },
  { title: "No relationship streaks", body: "You don't owe an app a daily check-in to be a good friend." },
  { title: 'No "Wrapped" guilt trips', body: "No annual recap telling you who you almost forgot." },
  { title: "No bloated social feed", body: "Check it in 10 seconds, then close the tab." },
];

function SectionHeader({ label, meta }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
      <span className="tracking-[0.06em] text-muted">{label}</span>
      {meta && <span className="text-faint">{meta}</span>}
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader label="The loop" meta="Three steps" />
          <h2
            id="how-heading"
            className="mt-8 font-sans text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            From one link to a wish that sounds like you.
          </h2>
          <div className="mt-10">
            {steps.map((step) => (
              <div key={step.title} className="border-t border-line/60 py-6">
                <h3 className="font-sans text-[16px] font-medium tracking-[-0.01em] text-ink">{step.title}</h3>
                <p className="mt-2 font-sans text-[14px] leading-[1.65] text-muted">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturesFolder() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section id="features" aria-labelledby="features-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader label="Inside the folder" meta="Tap to reveal" />
          <h2
            id="features-heading"
            className="mt-8 font-sans text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            Everything you need, nothing to scroll.
          </h2>
          <p className="mt-3 font-sans text-[14px] leading-[1.65] text-muted">
            Open the folder to see what lives beside a name.
          </p>
        </div>
        <div className="mt-6 flex min-h-[420px] flex-col items-center justify-end gap-6 sm:flex-row sm:items-end sm:gap-12">
          <FolderFloat
            label="A person, remembered"
            sublabel="6 quiet details"
            trigger="click"
            physics={false}
            drift={0}
            openDuration={360}
            stagger={35}
            spread={170}
            lift={20}
            folderColor="#2c2c2f"
            frontColor="#3f3f46"
            paperColor="#f4f4f5"
            itemColor="#27272a"
            itemTextColor="#f4f4f5"
            labelColor="#f4f4f5"
            items={[
              "Context Scratchpad",
              "Gift Vault",
              "Reminder Rules",
              "Leap-day care",
              "Link · Pending Inbox",
              "Private .ics feed",
            ]}
            onSelect={(value) => setSelected(String(value))}
          />
          <div className="min-w-0 flex-1 pb-4 font-mono text-[11px] leading-[1.8] text-faint">
            <p className="text-muted">{selected ? `Selected · ${selected}` : "Click the folder to reveal features."}</p>
            <p className="mt-3">FEB 29 · Leap day · observed Feb 28 / Mar 1 in non-leap years</p>
            <p className="mt-2">14d · gift &nbsp; 3d · prep &nbsp; 0d · wish</p>
            <p className="mt-2">14d / 3d / 8:00 AM local · deduped</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  return (
    <section id="manifesto" aria-labelledby="manifesto-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader label="What we refuse to build" meta="On purpose" />
          <h2
            id="manifesto-heading"
            className="mt-8 font-sans text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            Invisible until it matters.
          </h2>
          <div className="mt-10">
            {refusals.map((item) => (
              <div key={item.title} className="border-t border-line/60 py-4">
                <h3 className="font-sans text-[14px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1 font-sans text-[13px] leading-[1.6] text-muted">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 border-t border-line/60 pt-5 font-mono text-[11px] leading-[1.7] text-faint">
            Hourly checks. Reminders at 14d, 3d, and 8:00 AM in your timezone. Deduplicated so the same
            nudge never sends twice.
          </p>
        </div>
      </div>
    </section>
  );
}

export function ScreenSwap() {
  const [reduced, setReduced] = useState(false);
  const [userControlled, setUserControlled] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncReduced = () => setReduced(mq.matches);
    syncReduced();
    mq.addEventListener("change", syncReduced);
    return () => mq.removeEventListener("change", syncReduced);
  }, []);

  useEffect(() => {
    const sync = () =>
      setTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="screens" aria-labelledby="screens-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader label="The screens" meta="Five views · one place" />
          <h2
            id="screens-heading"
            className="mt-8 font-sans text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            Many screens, no clutter.
          </h2>
          <p className="mt-3 font-sans text-[14px] leading-[1.65] text-muted">
            Up Next, a contact&rsquo;s context, the link you share, the pending inbox, and private calendar sync.
          </p>
        </div>

        <p className="mt-6 font-mono text-[11px] text-faint">
          {reduced
            ? "Static preview · reduced motion"
            : userControlled
              ? "Your turn · click or drag to shuffle"
              : "Auto-shuffling · click a card to take control"}
        </p>
        <div className="screen-swap mt-4">
          {reduced ? (
            <BlurFade className="rounded-lg border border-line bg-panel p-3">
              <img
                src={screens[0].src}
                alt={screens[0].alt}
                width={1000}
                height={711}
                loading="lazy"
                className="block h-auto w-full rounded-md"
              />
              <p className="mt-3 font-mono text-[11px] text-faint">{screens[0].label}</p>
            </BlurFade>
          ) : (
            <CardSwap
              width={440}
              height={340}
              cardDistance={44}
              verticalDistance={32}
              depth={70}
              skewAmount={4}
              visibleCards={4}
              delay={3200}
              autoplay={!userControlled}
              pauseOnHover={false}
              draggable={userControlled}
              parallax={0.15}
              dim={0.35}
              cardRadius={10}
              intro={false}
              theme={theme}
              onCardClick={() => setUserControlled(true)}
            >
              {screens.map((screen, index) => (
                <Card key={screen.src} className="overflow-hidden">
                  <BlurFade delay={index * 0.05} duration={0.45} blur="8px" inView>
                    <img
                      src={screen.src}
                      alt={screen.alt}
                      width={1000}
                      height={711}
                      loading={index === 0 ? "eager" : "lazy"}
                      className="block h-[280px] w-full rounded-t-md object-cover object-top"
                    />
                    <p className="border-t border-line/60 bg-panel px-4 py-2 font-mono text-[11px] text-faint">
                      {screen.label}
                    </p>
                  </BlurFade>
                </Card>
              ))}
            </CardSwap>
          )}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="start" aria-labelledby="start-heading">
      <div className="mx-auto max-w-[720px] px-5 py-20 sm:py-28">
        <div className="max-w-[576px]">
          <SectionHeader label="Start here" meta="$0 forever" />
          <h2
            id="start-heading"
            className="mt-8 font-sans text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px]"
          >
            15 friends in one group chat is all it takes.
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-4">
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
