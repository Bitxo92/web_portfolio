import { cn } from "../lib/cn";

/** Neon section title: a white tube word followed by a violet tube word ("About Me"). */
export function SectionHeading({ title, accent, id, className }) {
  return (
    <h2
      id={id}
      className={cn(
        "flex flex-wrap items-baseline justify-center gap-x-3 font-neon text-[40px] leading-[44px] tracking-[-0.4px] md:gap-x-[22px] md:text-[72px] md:leading-[76px] md:tracking-[-0.72px] lg:text-[clamp(56px,8svh,72px)] lg:leading-[1.06]",
        className
      )}
    >
      <span className="text-text-primary neon-text-xl-white">{title}</span>
      <span className="text-neon-violet-core neon-text-xl-violet">{accent}</span>
    </h2>
  );
}
