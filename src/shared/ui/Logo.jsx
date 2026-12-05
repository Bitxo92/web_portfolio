import { cn } from "../lib/cn";

export function Logo({ className }) {
  return (
    <span className={cn("inline-flex items-center gap-2 font-mono text-[28px] leading-8 tracking-[0.28px]", className)}>
      <span className="text-text-primary neon-text-s-white" aria-hidden="true">
        &lt;
      </span>
      <span className="text-neon-violet-core neon-text-s-violet">Portfolio /&gt;</span>
    </span>
  );
}
