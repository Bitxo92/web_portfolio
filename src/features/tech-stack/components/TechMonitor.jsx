import { useRef } from "react";
import { useInView } from "motion/react";
import { cn } from "../../../shared/lib/cn";
import { usePrefersReducedMotion } from "../../../shared/hooks/usePrefersReducedMotion";
import { useTerminalTyping } from "../hooks/useTerminalTyping";
import { TechLogo } from "./TechLogo";

/*
 * Flat-screen monitor running a terminal (Figma "Tech monitor"): Compact on phones, Large from
 * tablet up. Every size is Figma pixels × --m, which the stage sets per breakpoint, so the
 * monitor scales with the keyboard. On phones the screen widens to the column (cqw of the
 * stage's container), capped at 400 design px.
 */

function Cursor({ blinking }) {
  return (
    <span
      className={cn(
        "ml-[0.25em] inline-block h-[0.95em] w-[1em] translate-y-[0.14em] bg-neon-terminal tube-terminal tube-glow",
        blinking && "motion-safe:animate-[caret-blink_1.05s_steps(1)_infinite]"
      )}
    />
  );
}

/** One run: `cat <id>.md` types after the prompt, then the entry prints. Keyed per technology. */
function TerminalRun({ tech, running, instant }) {
  const run = useTerminalTyping(`cat ${tech.id}.md`, tech.description, { running, instant });
  return (
    <div aria-hidden="true" className="relative flex flex-col gap-[calc(8*var(--m))] font-mono md:gap-[calc(10*var(--m))]">
      <p className="text-[calc(16*var(--m))] leading-[calc(18*var(--m))] whitespace-pre text-neon-terminal/70 md:text-[calc(18*var(--m))] md:leading-[calc(20*var(--m))]">
        {"~/stack$ "}
        {run.command}
        {!run.printed && <Cursor blinking={run.command.length === 0} />}
      </p>
      <div className={cn("flex items-center gap-[calc(10*var(--m))] md:gap-[calc(12*var(--m))]", !run.printed && "invisible")}>
        <span className="inline-flex size-[calc(32*var(--m))] shrink-0 items-center justify-center rounded-[calc(7*var(--m))] border border-neon-terminal/35 bg-neon-terminal/6 md:size-[calc(40*var(--m))] md:rounded-[calc(9*var(--m))]">
          <TechLogo icon={tech.icon} className="size-[calc(20*var(--m))] md:size-[calc(24*var(--m))]" />
        </span>
        <span className="flex min-w-0 flex-row flex-wrap items-baseline gap-x-[calc(10*var(--m))] gap-y-[calc(2*var(--m))] md:gap-x-[calc(14*var(--m))]">
          <span className="text-[calc(32*var(--m))] leading-[calc(32*var(--m))] whitespace-nowrap text-neon-terminal-core neon-text-m-terminal md:text-[calc(40*var(--m))] md:leading-[calc(44*var(--m))]">
            {tech.name}
          </span>
          <span className="text-[calc(16*var(--m))] leading-[calc(18*var(--m))] whitespace-nowrap text-neon-terminal/70 md:text-[calc(18*var(--m))] md:leading-[calc(20*var(--m))]">
            {tech.tags}
          </span>
        </span>
      </div>
      <p className="text-[calc(20*var(--m))] leading-[calc(22*var(--m))] text-neon-terminal neon-text-s-terminal md:text-[calc(22*var(--m))] md:leading-[calc(26*var(--m))]">
        {run.output}
        {run.printed && <Cursor blinking={run.done} />}
      </p>
    </div>
  );
}

export function TechMonitor({ tech, className }) {
  const screen = useRef(null);
  const inView = useInView(screen, { once: true, amount: 0.5 });
  const reducedMotion = usePrefersReducedMotion();

  return (
    <div
      className={cn(
        "relative rounded-[calc(16*var(--m))] border-[1.25px] border-border-subtle bg-[#0d0a24] px-[calc(10*var(--m))] pt-[calc(10*var(--m))] pb-[calc(22*var(--m))] shadow-[0_0_calc(8*var(--m))_rgb(168_85_247/0.6),0_0_calc(40*var(--m))_calc(2*var(--m))_rgb(168_85_247/0.32)] md:rounded-[calc(20*var(--m))] md:border-[1.5px] md:px-[calc(12*var(--m))] md:pt-[calc(12*var(--m))] md:pb-[calc(28*var(--m))]",
        className
      )}
    >
      <div
        ref={screen}
        className="relative h-[calc(230*var(--m))] w-[min(calc(100cqw-20*var(--m)-2.5px),calc(400*var(--m)))] overflow-hidden rounded-[calc(6*var(--m))] bg-[linear-gradient(180deg,#120d30,#07061a)] px-[calc(14*var(--m))] py-[calc(14*var(--m))] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.55)] md:h-[calc(234*var(--m))] md:w-[calc(416*var(--m))] md:rounded-[calc(8*var(--m))] md:px-[calc(20*var(--m))] md:py-[calc(16*var(--m))]"
      >
        <span
          aria-hidden="true"
          className="absolute top-[calc(-90*var(--m))] left-[calc(-60*var(--m))] size-[calc(220*var(--m))] rounded-full bg-neon-terminal/14 blur-[calc(52*var(--m))] md:top-[calc(-120*var(--m))] md:left-[calc(-70*var(--m))] md:size-[calc(300*var(--m))] md:blur-[calc(72*var(--m))]"
        />
        <TerminalRun key={tech.id} tech={tech} running={inView} instant={reducedMotion} />
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgb(255_255_255/0.08),transparent_45%)]" />
      </div>
      {/* Power LED on the chin */}
      <span
        aria-hidden="true"
        className="absolute bottom-[calc(8.5*var(--m))] left-1/2 size-[calc(5*var(--m))] -translate-x-1/2 rounded-full bg-neon-violet-core tube-violet tube-glow md:bottom-[calc(11*var(--m))] md:size-[calc(6*var(--m))]"
      />
      {/* What the screen shows, announced once per key instead of letter by letter */}
      <p className="sr-only" aria-live="polite">
        {tech.name}, {tech.tags}: {tech.description}
      </p>
    </div>
  );
}
