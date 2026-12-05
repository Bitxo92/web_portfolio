import auroraViolet from "../../assets/sky/aurora-violet.svg";
import auroraCyan from "../../assets/sky/aurora-cyan.svg";
import auroraPink from "../../assets/sky/aurora-pink.svg";
import { cn } from "../lib/cn";

const tones = { violet: auroraViolet, cyan: auroraCyan, pink: auroraPink };

/** A blurred aurora light (pre-blurred SVG from Figma). Position and size come from className. */
export function Aurora({ tone = "violet", className }) {
  return (
    <img
      src={tones[tone]}
      alt=""
      aria-hidden="true"
      decoding="async"
      draggable="false"
      className={cn("pointer-events-none absolute max-w-none select-none", className)}
    />
  );
}
