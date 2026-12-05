import avatarPhoto from "../../../assets/images/avatar-photo.webp";
import orbit from "../../../assets/hero/orbit.png";
import spillPink from "../../../assets/hero/light-spill-pink.svg";
import spillCyan from "../../../assets/hero/light-spill-cyan.svg";
import tubePink from "../../../assets/hero/neon-tube-pink.svg";
import arcCyan from "../../../assets/hero/neon-tube-cyan-arc.svg";
import arcViolet from "../../../assets/hero/neon-tube-violet-arc.svg";
import { TechIcon } from "../../../shared/ui/TechIcon";
import { cn } from "../../../shared/lib/cn";
import { ringTech } from "../hero.data";

// Layer boxes as % of the 468px Figma frame, glow bleed included.
const layers = [
  { src: spillPink, style: { left: "-18.27%", top: "-18.27%", width: "136.53%", height: "136.53%" } },
  { src: spillCyan, style: { left: "19.23%", top: "-13.46%", width: "101.92%", height: "101.92%" } },
  { src: orbit, style: { left: "1.346%", top: "1.346%", width: "97.31%", height: "97.31%" } },
  { src: tubePink, style: { left: "-2.63%", top: "-2.63%", width: "105.26%", height: "105.26%" } },
  { src: arcCyan, style: { left: "-7.57%", top: "-9.36%", width: "107.57%", height: "109.36%" } },
  { src: arcViolet, style: { left: "0%", top: "0%", width: "106%", height: "109.36%" } },
];

/** Portrait inside a pink neon ring with cyan/violet arcs and orbiting tech logos. */
export function AvatarRing({ className }) {
  return (
    <div className={cn("relative aspect-square shrink-0", className)}>
      {layers.map((layer, i) => (
        <img
          key={i}
          src={layer.src}
          alt=""
          aria-hidden="true"
          draggable="false"
          className="pointer-events-none absolute max-w-none select-none"
          style={layer.style}
        />
      ))}
      <img
        src={avatarPhoto}
        alt="Illustrated portrait of Alejandro Patiño"
        width="346"
        height="346"
        className="absolute rounded-full"
        style={{ left: "13.08%", top: "13.08%", width: "73.85%", height: "73.85%" }}
      />
      {ringTech.map((tech) => (
        <span
          key={tech.icon}
          aria-hidden="true"
          className="absolute"
          style={{
            left: tech.left,
            top: tech.top,
            width: "11.11%",
            height: "11.11%",
            filter: `drop-shadow(0 0 12px rgb(${tech.glow} / 0.35)) drop-shadow(0 0 4px rgb(${tech.glow} / 0.75))`,
          }}
        >
          <TechIcon name={tech.icon} className="absolute inset-[4.17%] size-[91.66%]" />
        </span>
      ))}
    </div>
  );
}
