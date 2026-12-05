import { ChevronsDown } from "lucide-react";
import { cn } from "../../../shared/lib/cn";

export function ScrollCue({ className }) {
  return (
    <a
      href="#about"
      aria-label="Scroll to About"
      className={cn("flex flex-col items-center gap-1.5 text-text-muted transition-colors hover:text-text-secondary", className)}
    >
      <span className="font-mono text-lg leading-5 tracking-[0.72px]">SCROLL</span>
      <ChevronsDown aria-hidden="true" className="size-[22px] text-neon-violet-soft tube-violet icon-glow motion-safe:animate-[scroll-bounce_1.4s_infinite]" />
    </a>
  );
}
