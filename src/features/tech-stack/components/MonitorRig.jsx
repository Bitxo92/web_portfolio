import { cn } from "../../../shared/lib/cn";
import { TechMonitor } from "./TechMonitor";

/*
 * The monitor on its stand (Figma "Monitor rig"). The base plate lies on the keyboard's desk
 * plane (48° tilt, same perspective as the keyboard); the green desk light is the screen's glow
 * falling on the desk. Sizes are Figma pixels × --m: Compact stand on phones, Large from tablet up.
 */
const onDesk = "[transform:translateX(-50%)_rotateX(48deg)]";

export function MonitorRig({ tech, className }) {
  return (
    <div className={cn("relative w-fit [perspective:calc(2200*var(--u))]", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[calc(218.5*var(--m))] left-1/2 h-[calc(165*var(--m))] w-[calc(300*var(--m))] rounded-[50%] bg-neon-terminal/18 blur-[calc(44*var(--m))] md:top-[calc(211.5*var(--m))] md:h-[calc(231*var(--m))] md:w-[calc(420*var(--m))] md:blur-[calc(60*var(--m))]",
          onDesk
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[calc(276.6*var(--m))] left-1/2 h-[calc(58.7*var(--m))] w-[calc(112*var(--m))] rounded-full bg-[#05040f] shadow-[0_0_calc(6*var(--m))_rgb(168_85_247/0.4),0_0_calc(24*var(--m))_calc(2*var(--m))_rgb(168_85_247/0.3)] md:top-[calc(290*var(--m))] md:h-[calc(88*var(--m))] md:w-[calc(168*var(--m))]",
          onDesk
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute top-[calc(271.6*var(--m))] left-1/2 h-[calc(58.7*var(--m))] w-[calc(112*var(--m))] rounded-full border-[1.5px] border-border-subtle bg-[#0d0a24] md:top-[calc(283*var(--m))] md:h-[calc(88*var(--m))] md:w-[calc(168*var(--m))]",
          onDesk
        )}
      />
      <span
        aria-hidden="true"
        className="absolute top-[calc(259*var(--m))] left-1/2 h-[calc(42*var(--m))] w-[calc(32*var(--m))] -translate-x-1/2 rounded-[calc(5*var(--m))] border border-border-subtle bg-[linear-gradient(180deg,#120d30,#07061a)] md:top-[calc(271*var(--m))] md:h-[calc(56*var(--m))] md:w-[calc(48*var(--m))] md:rounded-[calc(8*var(--m))]"
      />
      <TechMonitor tech={tech} />
    </div>
  );
}
