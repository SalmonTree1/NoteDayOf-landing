import {
  ContactProfileCard,
  MagicLinkCard,
  PendingInboxCard,
  WishLauncherCard,
} from "./Mockups";
import { APP_URL } from "./Shell";
import { Button } from "./ui/button";

type SectionHeaderProps = {
  index: string;
  label: string;
  meta?: string;
};

function SectionHeader({ index, label, meta }: SectionHeaderProps) {
  return (
    <div className="flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
      <span className="tracking-[0.06em] text-muted">{`${index} / ${label}`}</span>
      {meta && <span className="text-faint">{meta}</span>}
    </div>
  );
}

const steps = [
  {
    n: "01",
    title: "Drop one link",
    body: "Put your /u/link in the group chat. Friends fill in their birthday and favorite things — no account for them, no Sunday spent typing 50 dates. Approve or merge in one click.",
  },
  {
    n: "02",
    title: "Remember the person",
    body: "Sizes, coffee orders, allergies, how you met, and past gifts sit right beside their name. A scratchpad, not a spreadsheet.",
  },
  {
    n: "03",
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

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader index="01" label="The loop" meta="Three steps" />
          <h2
            id="how-heading"
            className="mt-8 text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            From one link to a wish that sounds like you.
          </h2>
          <div className="mt-10">
            {steps.map((step) => (
              <div
                key={step.n}
                className="flex flex-col gap-2 border-t border-line/60 py-6 sm:flex-row sm:gap-8"
              >
                <span className="w-10 shrink-0 font-mono text-[11px] text-faint">{step.n}</span>
                <div>
                  <h3 className="text-[16px] font-medium tracking-[-0.01em] text-ink">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-muted">{step.body}</p>
                </div>
              </div>
            ))}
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
          <SectionHeader index="02" label="What we refuse to build" meta="On purpose" />
          <h2
            id="manifesto-heading"
            className="mt-8 text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            Invisible until it matters.
          </h2>
          <div className="mt-10">
            {refusals.map((item) => (
              <div key={item.title} className="border-t border-line/60 py-4">
                <h3 className="text-[14px] font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-[13px] leading-[1.6] text-muted">{item.body}</p>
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

export function Showcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-heading" className="border-b border-line/60">
      <div className="mx-auto max-w-[720px] px-5 py-16 sm:py-24">
        <div className="max-w-[576px]">
          <SectionHeader index="03" label="A closer look" meta="Contact profile · Wish launcher" />
          <h2
            id="showcase-heading"
            className="mt-8 text-[28px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[40px]"
          >
            The date is the easy part.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-muted">
            Everything you&rsquo;d want to know before you type a single word, on one quiet screen.
          </p>
        </div>

        <div className="mt-10 space-y-5">
          <ContactProfileCard />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-line bg-panel px-4 py-3 font-mono text-[11px] text-faint">
            <span className="text-muted">FEB 29</span>
            <span>Leap day · observed Feb 28 / Mar 1 in non-leap years</span>
          </div>
          <WishLauncherCard />
        </div>

        <div className="mt-16 max-w-[576px]">
          <SectionHeader index="04" label="The link, from their side" meta="No login" />
          <p className="mt-4 text-[14px] leading-[1.65] text-muted">
            Friends fill in their name, month and day, and optional favorite things. Submissions wait in
            your pending inbox until you approve, merge, or dismiss them.
          </p>
        </div>
        <div className="mt-8 space-y-5">
          <MagicLinkCard />
          <PendingInboxCard />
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
          <SectionHeader index="05" label="Start here" meta="$0 forever" />
          <h2
            id="start-heading"
            className="mt-8 text-[30px] font-semibold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[44px]"
          >
            15 friends in one group chat is all it takes.
          </h2>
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
