import { forwardRef } from "react";
import { cn } from "../../../shared/lib/cn";
import { KEYBOARD } from "../techStack.data";
import { TechLogo } from "./TechLogo";

const u = (n) => `calc(${n} * var(--u))`;
const z = (n) => `translateZ(${u(n)})`;

/**
 * One translucent backlit key. Layers sit at different depths inside the keyboard's 3D space:
 * brand glow on the deck (z 1), the key skirt (z 6) and the cap (z 22). Pressed keys sink.
 */
export const Keycap = forwardRef(function Keycap({ tech, index, pressed, tabIndex, onSelect, onKeyDown }, ref) {
  const col = index % KEYBOARD.cols;
  const row = Math.floor(index / KEYBOARD.cols);
  const step = KEYBOARD.key + KEYBOARD.gap;
  const brand = (alpha) => `rgb(${tech.brand} / ${alpha})`;

  return (
    <button
      ref={ref}
      type="button"
      aria-pressed={pressed}
      aria-label={tech.name}
      tabIndex={tabIndex}
      onClick={() => onSelect(tech.id)}
      onKeyDown={onKeyDown}
      className="group absolute cursor-pointer rounded-[calc(18*var(--u))] outline-none [transform-style:preserve-3d]"
      style={{
        left: u(KEYBOARD.pad + col * step),
        top: u(KEYBOARD.pad + row * step),
        width: u(KEYBOARD.key),
        height: u(KEYBOARD.key),
      }}
    >
      <span
        aria-hidden="true"
        className="absolute rounded-full transition-opacity duration-200"
        style={{
          inset: u(-8),
          transform: z(1),
          background: `radial-gradient(closest-side, ${brand(pressed ? 0.75 : 0.38)}, transparent)`,
        }}
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 transition-transform duration-150 ease-out"
        style={{
          borderRadius: u(18),
          transform: z(pressed ? 3 : 6),
          background: `linear-gradient(${brand(0.3)}, ${brand(0.3)}), #0a0820`,
          border: `1px solid ${brand(0.35)}`,
        }}
      />
      <span
        aria-hidden="true"
        className={cn(
          "absolute flex items-center justify-center transition-[transform,border-color,box-shadow] duration-150 ease-out",
          "group-focus-visible:shadow-[0_0_0_3px_#22d3ee]"
        )}
        style={{
          left: u(8),
          top: u(5),
          width: u(KEYBOARD.key - 16),
          height: u(KEYBOARD.key - 16),
          borderRadius: u(14),
          transform: z(pressed ? 10 : 22),
          background: `linear-gradient(${brand(0.26)}, ${brand(0.26)}), #1b1542`,
          border: pressed ? "2px solid #f5f3ff" : `1.2px solid ${brand(0.7)}`,
        }}
      >
        <TechLogo icon={tech.icon} className="size-[calc(42*var(--u))]" />
      </span>
    </button>
  );
});
