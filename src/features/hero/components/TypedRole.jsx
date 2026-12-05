import { useEffect, useRef } from "react";
import Typed from "typed.js";
import { usePrefersReducedMotion } from "../../../shared/hooks/usePrefersReducedMotion";
import { cn } from "../../../shared/lib/cn";
import { typedRoles } from "../hero.data";

/** "> Mobile Developer▌" — VT323 cyan neon with a pink tube caret. */
export function TypedRole({ className }) {
  const target = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion || !target.current) return undefined;
    const typed = new Typed(target.current, {
      strings: typedRoles,
      typeSpeed: 70,
      backSpeed: 40,
      backDelay: 1800,
      startDelay: 400,
      loop: true,
      showCursor: false,
    });
    return () => typed.destroy();
  }, [reducedMotion]);

  return (
    <p
      className={cn(
        "flex items-center gap-2 font-mono text-[22px] leading-[26px] tracking-[0.44px] text-neon-cyan-core neon-text-m-cyan md:text-[30px] md:leading-[34px] lg:text-[40px] lg:leading-[44px] lg:tracking-normal",
        className
      )}
    >
      <span className="sr-only">{typedRoles[0]}</span>
      <span aria-hidden="true" className="whitespace-nowrap">
        {"> "}
        <span ref={target}>{reducedMotion ? typedRoles[0] : ""}</span>
      </span>
      <span
        aria-hidden="true"
        className="inline-block h-[18px] w-2 rounded-[2px] bg-neon-pink-core tube-pink tube-glow motion-safe:animate-[caret-blink_1.05s_steps(1)_infinite] md:h-6 md:w-[11px] lg:h-[30px] lg:w-[14px]"
      />
    </p>
  );
}
