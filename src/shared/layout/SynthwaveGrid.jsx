import gridHero from "../../assets/sky/grid-lines.svg";
import gridContact from "../../assets/sky/grid-lines-contact.svg";
import { cn } from "../lib/cn";

const variants = { hero: gridHero, contact: gridContact };

/**
 * The perspective "synthwave" floor. The line art is wider than its box and converges on the
 * centre; it fades in from the top. `className` sets position, height and opacity.
 */
export function SynthwaveGrid({ variant = "hero", className }) {
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 overflow-hidden", className)}>
      <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000)]">
        <img
          src={variants[variant]}
          alt=""
          decoding="async"
          draggable="false"
          className="absolute inset-y-0 h-full max-w-none select-none [left:calc(var(--grid-overscan,116.67%)*-1)] [right:calc(var(--grid-overscan,116.67%)*-1)] [width:calc(100%+2*var(--grid-overscan,116.67%))] max-md:[--grid-overscan:194%]"
        />
      </div>
    </div>
  );
}
