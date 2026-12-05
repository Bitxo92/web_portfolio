import { cn } from "../../../shared/lib/cn";
import { TechLogo } from "./TechLogo";

/**
 * Summary of the pressed key (Figma "Key callout"): Compact on phones, Regular on tablets,
 * Large on desktop. Announced politely to screen readers when it changes.
 */
export function KeyCallout({ tech, className }) {
  return (
    <div
      aria-live="polite"
      className={cn(
        "flex w-[196px] items-center gap-2.5 text-left md:w-[300px] md:gap-4 lg:w-[470px] lg:gap-[22px]",
        className
      )}
    >
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border-subtle bg-[rgb(255_255_255/0.06)] md:size-14 md:rounded-[14px] lg:size-[84px] lg:rounded-[20px]">
        <TechLogo icon={tech.icon} className="size-6 md:size-8 lg:size-12" />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5 lg:gap-1.5">
        <span className="text-[15px] leading-5 font-bold text-text-primary md:text-xl md:leading-7 lg:text-[32px] lg:leading-[38px]">
          {tech.name}
        </span>
        <span className="text-[13px] leading-[18px] text-text-secondary md:text-base md:leading-[26px] lg:text-xl lg:leading-[30px]">
          {tech.description}
        </span>
      </span>
    </div>
  );
}
