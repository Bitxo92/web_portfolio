import { cn } from "../../../shared/lib/cn";
import { RevealItem } from "../../../shared/ui/Reveal";

const tones = {
  cyan: { tube: "tube-cyan", ring: "border-neon-cyan-core", fill: "bg-[rgb(34_211_238/0.06)]", text: "text-neon-cyan-core" },
  pink: { tube: "tube-pink", ring: "border-neon-pink-core", fill: "bg-[rgb(236_72_153/0.06)]", text: "text-neon-pink-core" },
  violet: { tube: "tube-violet", ring: "border-neon-violet-core", fill: "bg-[rgb(168_85_247/0.06)]", text: "text-neon-violet-core" },
};

/**
 * Glass card with a neon icon tile (Figma "Service Card").
 * Phone: compact row with a one-line summary · Tablet: row with the full text · Desktop: vertical card.
 * Short desktop screens: the tile sits beside the title, the text spans the card below.
 * Slides in as one step of the RevealGroup around the list.
 */
export function ServiceCard({ icon, tone, title, summary, body }) {
  const Icon = icon;
  const t = tones[tone];
  return (
    <RevealItem as="article" className="flex h-full items-center gap-3.5 rounded-2xl px-3.5 py-3 glass-card md:items-start md:gap-5 md:rounded-[22px] md:p-5 lg:flex-col lg:gap-[clamp(8px,1.6svh,14px)] lg:p-[clamp(20px,3.1svh,28px)] short:grid short:grid-cols-[auto_1fr] short:content-start short:items-center short:gap-x-3.5 short:gap-y-2.5 short:p-[18px]">
      <span
        className={cn(
          "inline-flex size-10 shrink-0 items-center justify-center rounded-[11px] border-[1.5px] tube-glow md:size-[52px] md:rounded-[15px] short:size-11 short:rounded-[13px]",
          t.tube,
          t.ring,
          t.fill
        )}
      >
        <Icon aria-hidden="true" className={cn("size-[18px] icon-glow md:size-6", t.tube, t.text)} strokeWidth={2} />
      </span>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-1.5 lg:gap-3.5 short:contents">
        <h4 className="text-base leading-5 font-bold text-text-primary md:text-xl md:leading-7 md:font-medium">{title}</h4>
        <p className="text-sm leading-[22px] text-text-secondary md:hidden">{summary}</p>
        <p className="hidden text-sm leading-[22px] text-text-secondary md:block short:col-span-2">{body}</p>
      </div>
    </RevealItem>
  );
}
