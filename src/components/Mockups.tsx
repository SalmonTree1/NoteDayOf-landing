import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

const staticPill =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-full border px-3 text-[13px] font-medium";

export type UpNextPreviewProps = {
  stagger?: boolean;
};

export function UpNextPreview({ stagger = false }: UpNextPreviewProps) {
  const rowClass = stagger ? "nd-row-reveal" : "";
  return (
    <Card framed className="overflow-hidden">
      <div className="flex items-center justify-between border-b border-line/60 px-5 py-3 sm:px-7">
        <span className="font-pixel text-[15px] tracking-tight text-ink">notedayof</span>
        <div className="flex items-center gap-4 font-mono text-[11px] text-faint">
          <span className="text-muted">Up Next</span>
          <span>Inbox 03</span>
          <span className="hidden sm:inline">Settings</span>
        </div>
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-8">
        <p className="font-mono text-[11px] tracking-[0.12em] text-faint">SUN 20 DEC 2026</p>
        <h3 className="mt-3 text-[30px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[36px]">
          Up Next
        </h3>
        <p className="mt-2 text-[14px] text-muted">A 30-day look at the birthdays coming up.</p>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {["All", "Inner Circle", "Family", "Friend", "Work"].map((tier) => (
            <span
              key={tier}
              className={`rounded-full px-3 py-1 text-[12px] ${
                tier === "All" ? "bg-pill text-ink" : "text-faint"
              }`}
            >
              {tier}
            </span>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
          <span className="tracking-[0.06em] text-muted">01 / Today</span>
          <span className="text-faint">1 birthday</span>
        </div>

        <div className={`${rowClass} flex flex-col gap-3 border-b border-line/60 py-5 sm:flex-row sm:items-start sm:justify-between`} style={stagger ? { animationDelay: "80ms" } : undefined}>
          <div className="min-w-0">
            <div className="flex gap-4">
              <div className="w-14 shrink-0 font-mono text-[11px] leading-[1.5] text-faint">
                <div>Dec 20</div>
                <div>Sun</div>
              </div>
              <div className="min-w-0">
                <p className="text-[15px] font-medium text-ink">Maya Chen</p>
                <p className="mt-0.5 text-[13px] text-muted">Inner Circle · Turns 31</p>
              </div>
            </div>
            <p className="mt-3 text-[13px] leading-[1.6] text-muted sm:pl-[72px]">
              &ldquo;Happy birthday, Maya! Hope your day is a good one.&rdquo;
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 sm:pl-[72px]">
              <span className={`${staticPill} border-transparent bg-accent text-on-accent`}>
                Open in WhatsApp ↗
              </span>
              <span className={`${staticPill} border-transparent text-muted`}>Copy wish</span>
            </div>
          </div>
          <div className="flex items-center gap-2 pl-[72px] sm:pl-0">
            <Badge dot tone="accent">Today</Badge>
            <Badge>0d · wish</Badge>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
          <span className="tracking-[0.06em] text-muted">02 / Coming up</span>
          <span className="text-faint">Next 30 days</span>
        </div>

        <div className={`${rowClass} flex items-center justify-between gap-3 border-b border-line/60 py-4`} style={stagger ? { animationDelay: "160ms" } : undefined}>
          <div className="flex gap-4">
            <div className="w-14 shrink-0 font-mono text-[11px] leading-[1.5] text-faint">
              <div>Dec 23</div>
              <div>Wed</div>
            </div>
            <div>
              <p className="text-[14px] font-medium text-ink">Sam Rivera</p>
              <p className="mt-0.5 text-[12px] text-muted">Friend · Turns 29</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge>3d · prep</Badge>
            <span className="font-mono text-[11px] text-faint">In 3d</span>
          </div>
        </div>

        <div className={`${rowClass} flex items-center justify-between gap-3 border-b border-line/60 py-4`} style={stagger ? { animationDelay: "240ms" } : undefined}>
          <div className="flex gap-4">
            <div className="w-14 shrink-0 font-mono text-[11px] leading-[1.5] text-faint">
              <div>Dec 24</div>
              <div>Thu</div>
            </div>
            <div>
              <p className="text-[14px] font-medium text-ink">Leila Haddad</p>
              <p className="mt-0.5 text-[12px] text-muted">Family</p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-faint">In 4d</span>
        </div>

        <div className={`${rowClass} flex items-center justify-between gap-3 py-4`} style={stagger ? { animationDelay: "320ms" } : undefined}>
          <div className="flex gap-4">
            <div className="w-14 shrink-0 font-mono text-[11px] leading-[1.5] text-faint">
              <div>Jan 03</div>
              <div>Sun</div>
            </div>
            <div>
              <p className="text-[14px] font-medium text-ink">Theo Brooks</p>
              <p className="mt-0.5 text-[12px] text-muted">Friend</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge>14d · gift</Badge>
            <span className="font-mono text-[11px] text-faint">In 14d</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line/60 px-5 py-3 font-mono text-[11px] text-faint sm:px-7">
        <span>notedayof</span>
        <span>Dates worth keeping.</span>
      </div>
    </Card>
  );
}

export function MagicLinkCard() {
  const fields = [
    { label: "Your name", value: "e.g. Maya Chen", note: "" },
    { label: "Birthday", value: "MM / DD", note: "Month and day only." },
    { label: "Favorite things / wishlist", value: "Optional", note: "Coffee order, sizes, allergies." },
    { label: "Birth year", value: "Optional", note: "" },
  ];
  return (
    <Card className="px-5 py-5 sm:px-7 sm:py-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] text-faint">/u/alex-park</span>
        <span className="font-mono text-[11px] text-faint">Birthday link</span>
      </div>
      <h3 className="mt-4 text-[28px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
        Share your birthday
      </h3>
      <p className="mt-2 text-[13px] leading-[1.6] text-muted">
        Alex Park wants to remember your birthday. No account or birth year needed.
      </p>
      <div className="mt-5 space-y-3.5 border-t border-line/60 pt-5">
        {fields.map((field) => (
          <div key={field.label}>
            <div className="flex items-center justify-between text-[12px] text-ink">
              <span>{field.label}</span>
              {field.value === "Optional" && <span className="font-mono text-[11px] text-faint">Optional</span>}
            </div>
            <div className="mt-1.5 rounded-md bg-field px-3 py-2 font-mono text-[12px] text-faint">
              {field.value}
            </div>
            {field.note && <p className="mt-1 text-[11px] text-faint">{field.note}</p>}
          </div>
        ))}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className={`${staticPill} border-transparent bg-pill text-ink`}>Send birthday →</span>
        <span className="font-mono text-[11px] text-faint">Only Alex can see what you share.</span>
      </div>
    </Card>
  );
}

export function PendingInboxCard() {
  const items = [
    { name: "Mina Park", date: "Dec 27", hint: "No matching contact found." },
    { name: "Samuel Rivera", date: "Dec 23", hint: "Possible duplicate: Sam Rivera already has this birthday." },
    { name: "Ana Silva", date: "Jan 08", hint: "No matching contact found." },
  ];
  return (
    <Card className="px-5 py-5 sm:px-7 sm:py-6">
      <div className="flex items-center justify-between font-mono text-[11px] text-faint">
        <span>/inbox</span>
        <span>03 pending</span>
      </div>
      <h3 className="mt-3 text-[26px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
        Pending Inbox
      </h3>
      <p className="mt-2 text-[13px] text-muted">Review shared birthdays before adding them to your tracker.</p>
      <div className="mt-5 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
        <span className="text-muted">01 / Needs review</span>
        <span className="text-faint">03 pending</span>
      </div>
      {items.map((item) => (
        <div key={item.name} className="flex items-start justify-between gap-3 border-b border-line/60 py-3.5">
          <div className="flex gap-4">
            <span className="w-12 shrink-0 font-mono text-[11px] text-faint">{item.date}</span>
            <div>
              <p className="text-[14px] font-medium text-ink">{item.name}</p>
              <p className="mt-0.5 text-[12px] text-faint">{item.hint}</p>
              <p className="mt-2 font-mono text-[11px] text-muted">Approve · Merge · Dismiss</p>
            </div>
          </div>
          <span className="font-mono text-[11px] text-faint">Pending</span>
        </div>
      ))}
      <p className="mt-4 text-[12px] leading-[1.6] text-muted">
        A merge keeps the existing contact&rsquo;s notes, gifts, and reminder rules.
      </p>
    </Card>
  );
}

export function ContactProfileCard() {
  const vault = [
    { name: "Ceramics studio voucher", detail: "Saturday wheel-throwing class", tag: "Shortlisted" },
    { name: "A field guide to wildflowers", detail: "Paperback · local bookshop", tag: "Idea" },
  ];
  return (
    <Card framed className="px-5 py-5 sm:px-7 sm:py-7">
      <div className="flex items-center justify-between font-mono text-[11px] text-faint">
        <span>Up Next / Contact</span>
        <span>02 / Profile</span>
      </div>
      <h3 className="mt-4 text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[38px]">
        Maya Chen
      </h3>
      <p className="mt-2 text-[13px] text-muted">Inner Circle</p>
      <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-faint">
        <span>Dec 20</span>
        <span>·</span>
        <span>Turns 31</span>
        <span>·</span>
        <span>Sun</span>
        <span>·</span>
        <Badge dot tone="accent">Today</Badge>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className={`${staticPill} border-transparent bg-accent text-on-accent`}>Open in WhatsApp ↗</span>
        <span className={`${staticPill} border-line bg-pill text-ink`}>Edit contact</span>
      </div>

      <div className="mt-8 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
        <span className="tracking-[0.06em] text-muted">01 / Context Scratchpad</span>
        <span className="text-faint">Updated Dec 16</span>
      </div>
      <p className="mt-3 rounded-md bg-field px-4 py-3 text-[13px] leading-[1.6] text-muted">
        Always up for a long walk and a coffee. Loves a handwritten note more than a big gift. Ask how
        the ceramics class is going.
      </p>

      <div className="mt-7 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
        <span className="tracking-[0.06em] text-muted">02 / Gift Vault</span>
        <span className="text-faint">2 ideas</span>
      </div>
      {vault.map((item) => (
        <div key={item.name} className="flex items-start justify-between gap-3 border-b border-line/60 py-3">
          <div>
            <p className="text-[14px] font-medium text-ink">{item.name}</p>
            <p className="mt-0.5 text-[12px] text-muted">{item.detail}</p>
          </div>
          <span className="font-mono text-[11px] text-faint">{item.tag}</span>
        </div>
      ))}

      <div className="mt-7 flex items-center justify-between border-b border-line/60 pb-2 font-mono text-[11px]">
        <span className="tracking-[0.06em] text-muted">03 / Custom Reminder Rules</span>
        <span className="text-faint">Default (14d)</span>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-pill px-3 py-1 font-mono text-[11px] text-ink">14d</span>
        <span className="font-mono text-[11px] text-faint">30d</span>
        <span className="font-mono text-[11px] text-faint">Mute</span>
      </div>
    </Card>
  );
}

export function WishLauncherCard() {
  return (
    <Card className="px-5 py-5 sm:px-7 sm:py-6">
      <div className="flex items-center justify-between font-mono text-[11px] text-faint">
        <span>05 / This year&rsquo;s action</span>
        <span>0d · wish</span>
      </div>
      <h3 className="mt-4 text-[22px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink">
        One tap, already written
      </h3>
      <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[11px]">
        <span className="rounded-full bg-pill px-3 py-1 text-ink">whatsapp</span>
        <span className="px-2 text-faint">telegram</span>
        <span className="px-2 text-faint">sms</span>
      </div>
      <div className="mt-4 rounded-md bg-field px-4 py-3 text-[13px] leading-[1.6] text-muted">
        &ldquo;Happy birthday, Maya! Hope your day is a good one.&rdquo;
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className={`${staticPill} border-transparent bg-accent text-on-accent`}>
          Open in WhatsApp ↗
        </span>
        <span className={`${staticPill} border-transparent text-muted`}>Copy wish</span>
      </div>
      <p className="mt-4 font-mono text-[11px] leading-[1.6] text-faint">
        {`Template: “Happy birthday, {firstName}! Hope your day is a good one.”`}
      </p>
    </Card>
  );
}
